# portfolio-ml

Kod źródłowy pracy inżynierskiej **„Aplikacja do zarządzania prywatnym portfelem z rekomendacjami opartymi na ML”** (Politechnika Krakowska, Wydział Informatyki i Matematyki, 2027).

Aplikacja webowa do zarządzania portfelem akcji z GPW z modułem rekomendacji: model regresji logistycznej ocenia 60 spółek z indeksów WIG20 i mWIG40, a warstwa reguł dopasowuje propozycje do profilu ryzyka użytkownika i uzasadnia je za pomocą wartości SHAP.

> Rekomendacje mają charakter edukacyjny i nie stanowią porady inwestycyjnej.

## Struktura

| Katalog | Zawartość |
| --- | --- |
| `ml/src/` | Pobieranie notowań, cechy, model, walidacja i zapis ocen |
| `ml/notebooks/` | Analiza danych, porównanie modeli, backtest |
| `ml/config/` | Lista spółek z indeksem i sektorem |
| `db/migrations/` | Skrypty SQL tworzące schemat bazy danych |
| `backend/` | API w FastAPI wraz z testami |
| `frontend/` | Interfejs w React + TypeScript |
| `docs/figures/` | Wykresy wykorzystane w pracy |
| `.github/workflows/` | Konfiguracja ciągłej integracji |

## Wymagania

- Git
- Docker z Docker Compose
- Python 3.14

## Uruchomienie

1. Pobierz repozytorium i utwórz plik konfiguracji:

   ```bash
   git clone https://github.com/Frixu/portfolio_ml.git
   cd portfolio_ml
   cp .env.example .env
   ```

   W pliku `.env` uzupełnij co najmniej `POSTGRES_PASSWORD` i `JWT_SECRET`. Pliku `.env` nie należy publikować.

2. Uruchom aplikację (baza danych, backend i frontend):

   ```bash
   docker compose up -d --build
   ```

   Przy pierwszym uruchomieniu baza tworzy schemat z migracji w `db/migrations/`.

3. Utwórz środowisko Pythona i sprawdź połączenie z bazą:

   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r ml/requirements.txt
   python ml/src/check_db.py
   ```

4. Załaduj dane i wyznacz oceny modelu:

   ```bash
   python ml/src/load_universe.py   # tylko przy pierwszym uruchomieniu
   python ml/src/fetch_prices.py    # raz w miesiącu
   python ml/src/score.py           # raz w miesiącu, po fetch_prices
   ```

5. Otwórz aplikację: **http://localhost:8080**

Zatrzymanie: `docker compose down`.

## Testy

Wymagana baza testowa (jednorazowo):

```bash
docker compose exec db createdb -U portfolio portfolio_test
```

Uruchomienie wszystkich testów:

```bash
pip install -r backend/requirements-dev.txt
pytest backend -v
```

Testy uruchamiane są też automatycznie w GitHub Actions przy każdej zmianie w repozytorium.
