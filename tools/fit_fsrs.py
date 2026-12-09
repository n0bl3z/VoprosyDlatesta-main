"""Подбор параметров FSRS-6 по журналу ответов с сайта.

Сайт пишет каждый ответ в Firebase: reviewLog/<предмет>/<id> = {a: id браузера, q: хеш вопроса, t: мс, g: 1–3}.
Скрипт склеивает ответы в истории «браузер × вопрос», подбирает 21 параметр оптимизатором py-fsrs
и печатает строку FSRS_PARAMS для app.js.

    pip install "fsrs[optimizer]"
    python tools/fit_fsrs.py javascript tiad          # скачать журналы из Firebase
    python tools/fit_fsrs.py --file log.json          # или взять выгрузку {id: {a, q, t, g}}

Оптимизатор py-fsrs рассчитан на карточки со свободным ответом. У нас 5 вариантов, и часть верных ответов
угаданы — из-за этого подобранные параметры будут чуть оптимистичнее; в app.js это поправляет GUESS_P.
"""
import argparse
import json
import urllib.request
from datetime import datetime, timezone

DB_URL = "https://quiz-admin-fe871-default-rtdb.europe-west1.firebasedatabase.app"
MIN_REVIEWS = 1000  # меньше — параметры получатся шумными, оптимизатор вернёт почти значения по умолчанию


def load_logs(subjects, file):
    if file:
        with open(file, encoding="utf-8") as f:
            return list((json.load(f) or {}).values())
    logs = []
    for subject in subjects:
        with urllib.request.urlopen(f"{DB_URL}/reviewLog/{subject}.json", timeout=60) as r:
            logs += list((json.load(r) or {}).values())
    return logs


def to_review_logs(raw):
    from fsrs import Rating, ReviewLog

    cards = {}
    result = []
    for e in sorted(raw, key=lambda e: e["t"]):
        if e.get("g") not in (1, 2, 3) or not e.get("a") or not e.get("q"):
            continue  # битая или чужая запись: в открытую базу может писать кто угодно
        card_id = cards.setdefault((e["a"], e["q"]), len(cards) + 1)
        when = datetime.fromtimestamp(e["t"] / 1000, tz=timezone.utc)
        result.append(ReviewLog(card_id, Rating(e["g"]), when, None))
    return result


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("subjects", nargs="*", default=["javascript", "tiad"])
    p.add_argument("--file", help="локальная выгрузка reviewLog/<предмет> в JSON")
    args = p.parse_args()

    logs = to_review_logs(load_logs(args.subjects, args.file))
    cards = len({log.card_id for log in logs})
    print(f"Ответов: {len(logs)}, историй «браузер × вопрос»: {cards}")
    if len(logs) < MIN_REVIEWS:
        print(f"Мало данных (нужно от {MIN_REVIEWS}), параметры будут ненадёжными.")

    from fsrs import Optimizer

    params = Optimizer(logs).compute_optimal_parameters()
    print("const FSRS_PARAMS = [" + ", ".join(f"{w:.4f}" for w in params) + "];")


if __name__ == "__main__":
    main()
