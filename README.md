# Crown of Thorns · Kronika zmian

Samodzielna strona z historią wydań gry. Zawiera polską, angielską, niemiecką, francuską, hiszpańską i włoską wersję językową. Działa bez instalowania zależności i bez etapu budowania.

## Publikacja

Docelowy adres to [changelog.crownofthorns.app](https://changelog.crownofthorns.app/). W GitHub Pages źródłem publikacji jest katalog główny gałęzi `main`. Plik `CNAME` określa nazwę subdomeny. Po powiązaniu domeny w GitHub Pages rekord DNS typu CNAME dla `changelog` powinien wskazywać na `14kam.github.io`.

## Dodawanie wydań

Wpisy po polsku znajdują się w `wydania.js`. Tłumaczenia o tych samych numerach są w plikach `en.js`, `de.js`, `fr.js`, `es.js` i `it.js`. Zmiany można wprowadzać bezpośrednio przez ChatGPT z dostępem do zapisu w tym repozytorium. Przykładowe polecenie do użycia razem z opisem zmian w grze:

> Zaktualizuj kronikę w 14kam/crown-of-thorns-changelog o nowe wydanie we wszystkich sześciu językach. Sprawdź wpisy i zapisz zmiany w repozytorium.

Sprawdź kompletność danych poleceniem `node check-notes.cjs`. Lokalny podgląd można uruchomić przez `python3 -m http.server 8000` i otworzyć [wersję 36 po polsku](http://localhost:8000/?lang=pl#v36).

## Historia

Pierwsza kronika obejmowała wydania 1–23. Kolejne stany strony do wersji 36 odtworzono w osobnych commitach. Daty wydań w kronice pochodzą z gry. Historia Git w tym repozytorium pokazuje daty importu i kolejnych edycji.
