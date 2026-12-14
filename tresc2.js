/* Część IV–V: Lancioni (zespół) + Reiss (16 pragnień) w praktyce */
(function () {
  var A = window.ACADEMY;
  A.deckCount = 18;
  A.parts.push({
    name: 'Część IV — Lancioni i Reiss',
    modules: [
      {
        n: '09',
        title: 'Lancioni: zespół jako system zaspokajania potrzeb',
        lede: 'Dlaczego efektywność zespołu zależy od dwóch grup czynników — i co lider naprawdę może zmienić.',
        md: `Model Lancioniego patrzy na zespół inaczej niż większość teorii motywacji: nie pyta „co motywuje ludzi”, a **„co sprawia, że zespół działa efektywnie”**. Odpowiedź dzieli się na dwie grupy czynników — wewnętrzne i zewnętrzne.

## Czynniki wewnętrzne (w zespole)
- **Struktura i role** — kto za co odpowiada, czy granice są jasne.
- **Normy** — niepisane zasady: czy można się nie zgodzić, czy błąd jest karany.
- **Kompetencje** — czy zespół ma umiejętności do zadania, nie tylko chęci.
- **Stopień zaspokojenia potrzeb członków** — czy praca daje im to, czego potrzebują.

## Czynniki zewnętrzne (poza zespołem)
- **Wsparcie organizacyjne** — narzędzia, budżet, decyzje, których zespół nie kontroluje.
- **Jasność celów** — czy zespół wie, po co istnieje i jak jest oceniany.
- **Rola lidera** — w jakim stopniu lider zaspokaja potrzeby zespołu i chroni go przed chaosem.

## Wniosek praktyczny
Z tych dwóch grup wynika coś, co często umyka w szkoleniach motywacyjnych: **większość problemów „motywacyjnych” to problemy systemowe**. Zespół, który nie wie, kto za co odpowiada, i któremu zmienia się cel co trzy tygodnie, nie potrzebuje warsztatu z motywacji. Potrzebuje jasnych ról i stabilnego celu.

| Objaw | Prawdopodobnie czynnik | Interwencja |
| „Nikt nie wie, kto co robi” | struktura i role | macierz odpowiedzialności |
| „Boję się przyznać do błędu” | normy | reakcja lidera na pierwszy błąd |
| „Nie mamy czym pracować” | wsparcie organizacyjne | eskalacja i priorytety |
| „Nie wiem, po co to robimy” | jasność celów | cel w jednym zdaniu |
| „Szef nie zauważa” | rola lidera | uznanie konkretne, nie ogólne |

~ Ważna ostrożność: model czynników efektywności zespołu bywa w polskich programach szkoleniowych rozwijany różnie. W tej akademii używamy go jako listy kontrolnej — trzech czynników wewnętrznych, trzech zewnętrznych i roli lidera — a nie jako jedynej obowiązującej wykładni.

> Zanim nazwiesz zespół „zdemotywowanym”, sprawdź role, normy i wsparcie. Motywacja rośnie w systemie, który nie marnuje ludzkiej pracy.`,
        key: [
          'Dwie grupy czynników: wewnętrzne (role, normy, kompetencje, potrzeby) i zewnętrzne (wsparcie, cele, lider).',
          'Większość problemów motywacyjnych w firmach to problemy systemowe.',
          'Model traktujemy jako listę kontrolną, nie jedyną wykładnię.'
        ],
        quiz: {
          q: 'Zespół zgłasza spadek zaangażowania, a od miesiąca co tydzień zmienia się priorytet. Co robisz najpierw?',
          opts: ['Warsztat motywacyjny', 'Ustabilizować cel i priorytety — to czynnik zewnętrzny', 'Podwyżki', 'Zmianę składu zespołu'],
          a: 1,
          why: 'Brak jasnego celu jest czynnikiem systemowym. Żadna interwencja motywacyjna nie działa w systemie, który co tydzień zmienia kierunek.'
        }
      },
      {
        n: '10',
        title: 'Reiss: szesnaście pragnień w praktyce handlowej',
        lede: 'Nie „jaki typ”, a „jakie natężenie” — i co z tego wynika dla rozmowy oraz oferty.',
        md: `Model Reissa mówi, że każdy człowiek ma wszystkie szesnaście pragnień, ale w różnym natężeniu. W praktyce handlowej to najprecyzyjniejsze narzędzie, jakie mamy do wyboru języka korzyści — pod warunkiem, że używamy go jako listy hipotez, nie diagnozy.

## Cztery pragnienia, które w B2B słychać najczęściej
| Pragnienie | Jak brzmi klient | Argument, który trafia | Ryzyko |
| Gromadzenie | „ile to zwróci”, „musi się liczyć” | zwrot, oszczędność, brak marnotrawstwa | przestaje słuchać argumentów o jakości |
| Status | „chcemy być nowocześni”, „u konkurencji mają” | referencje, prestiż, technologia | płaci za wizerunek, nie za funkcję |
| Spokój | „kto to będzie pilnował”, „nie chcę problemów” | opieka, serwis, jedna osoba kontaktu | boi się każdej zmiany |
| Porządek | „proszę o harmonogram” | plan, etapy, dokumentacja | paraliż przy niejasnym zakresie |

## Cztery rzadsze, ale decydujące
- **Niezależność** — klient chce decydować sam; nie lubi, gdy prowadzisz go za rękę.
- **Ciekawość** — kupuje wiedzę i nowość; trzeba dać mu coś do przemyślenia, nie tylko ofertę.
- **Rywalizacja** — porównuje się z innymi; działa argument „będziecie pierwsi w branży”.
- **Idealizm** — chce mieć poczucie sensu; działa argument wpływu i uczciwości.

## Jak to czytać w rozmowie
Słuchaj trzech rzeczy: **przymiotników** („spokojnie”, „porządnie”, „nowocześnie”), **powtórzeń** (to samo słowo w dwóch rozmowach) i **reakcji na argumenty** (na który klient dopowiada, a na który kiwa głową). Notuj, nie diagnozuj.

! Klient nie może usłyszeć, że rozpoznałeś jego pragnienie. Nazwanie go na głos („widzę, że kieruje panem status”) brzmi jak ocena i psuje rozmowę. Pragnienie to twoja notatka, nie komunikat.

> Reiss nie odpowiada na pytanie „kto to jest”. Odpowiada na pytanie „w jakim języku mam powiedzieć to samo”.`,
        key: [
          'Cztery pragnienia najczęstsze w B2B: gromadzenie, status, spokój, porządek.',
          'Czytaj przymiotniki, powtórzenia i reakcje na argumenty.',
          'Pragnienie to notatka handlowca, nigdy komunikat do klienta.'
        ],
        quiz: {
          q: 'Klient powtarza „nowocześnie” i pyta, co mają inne firmy z branży. Który język korzyści wybierasz?',
          opts: ['Zwrot z inwestycji', 'Referencje i prestiż — status', 'Gwarancja i serwis', 'Harmonogram wdrożenia'],
          a: 1,
          why: 'Powtarzające się „nowocześnie” i porównanie z branżą wskazują na status. Argument zwrotu może być dla niego drugorzędny.'
        }
      },
      {
        n: '11',
        title: 'Profil pragnień a decyzja zakupowa',
        lede: 'Jak z czterech pragnień zbudować sekwencję rozmowy i dlaczego dwa silne pragnienia mogą się kłócić.',
        md: `Pragnienia nie są listą życzeń. Tworzą układ, w którym jedno może blokować drugie — i to jest źródło najtrudniejszych opóźnień w sprzedaży.

## Kiedy pragnienia się kłócą
Klient z wysokim **statusem** i wysokim **spokojem** chce nowoczesnego rozwiązania, ale boi się wdrożenia, które może się nie udać. Obiecasz prestiż — zgodzi się; pokażesz ryzyko — wycofa się. Rozwiązanie: podaj prestiż i bezpieczeństwo w jednym zdaniu („będziecie pierwsi w regionie, a wdrożenie idzie etapami z naszym wsparciem”).

Klient z wysokim **gromadzeniem** i **ciekawością** chce nowinek, ale nie chce przepłacać. Rozwiązanie: nowość jako element zwrotu („to nowsza technologia, więc koszt utrzymania jest niższy”).

| Układ | Napięcie | Jak połączyć |
| status + spokój | prestiż vs ryzyko | etapowe wdrożenie z widocznym efektem |
| gromadzenie + ciekawość | nowość vs koszt | nowość jako oszczędność |
| niezależność + porządek | swoboda vs procedura | ramy i swoboda w ich granicach |
| rywalizacja + spokój | wygrana vs stabilność | przewaga bez zmiany organizacji |

## Sekwencja rozmowy według pragnień
1. Pierwsze zdanie w języku pragnienia dominującego.
2. Diagnoza w języku pragnienia drugiego (to zwykle obawa).
3. Prezentacja: korzyść z pragnienia pierwszego + zabezpieczenie obawy z drugiego.
4. Domknięcie: mały krok, który nie uruchamia obawy.

> Sprzedaż przegrywa nie na braku korzyści, a na nieobsłużonej obawie. Druga strona profilu to zwykle ta obawa.

! Praktyka: jeśli w rozmowie słyszysz dwa różne języki, nie wybieraj jednego. Obsłuż oba w jednym zdaniu — i sprawdź reakcję.`,
        key: [
          'Dwa silne pragnienia mogą się kłócić i blokować decyzję.',
          'Obsługuj korzyść z pragnienia pierwszego i obawę z drugiego w jednym zdaniu.',
          'Sekwencja: pierwsze zdanie w języku dominującym, diagnoza w języku obawy.'
        ],
        quiz: {
          q: 'Klient chce prestiżu, ale boi się wdrożenia. Co proponujesz?',
          opts: ['Najnowszy wariant bez warunków', 'Wdrożenie etapami z widocznym efektem i prestiżem w pierwszym etapie', 'Najtańszy wariant', 'Odroczenie decyzji'],
          a: 1,
          why: 'Status daje motywację, spokój daje zgodę. Etapowanie zaspokaja oba pragnienia jednocześnie, bez rezygnacji z ambicji.'
        }
      },
      {
        n: '12',
        title: 'Reiss i Lancioni w zespole: dopasowanie zadań',
        lede: 'Jak używać pragnień do przydzielania zadań i nagród — bez etykietowania ludzi.',
        md: `Pragnienia są użyteczne w zarządzaniu tylko w jednym zastosowaniu: **dopasowanie zadania i formy uznania**. Każde inne zastosowanie (ocena, rekrutacja, „typ zespołu”) jest nadużyciem.

## Dopasowanie zadania
| Pragnienie | Zadanie, które pasuje | Zadanie, które męczy |
| Niezależność | projekty z własnym zakresem | raportowanie co godzinę |
| Porządek | wdrożenia, dokumentacja | chaos start-upowy |
| Rywalizacja | cele, rankingi, konkursy | praca bez mierzalnego wyniku |
| Ciekawość | nowe wdrożenia, analizy | powtarzalna rutyna |
| Kontakt społeczny | obsługa klienta, szkolenia | praca samotna |
| Spokój | stabilny portfel klientów | ciągłe zmiany priorytetów |

## Formy uznania
Uznanie musi być w języku pragnienia, inaczej nie działa. Dla statusu — publicznie i z tytułem. Dla porządku — docenienie jakości dokumentacji. Dla niezależności — „zrobiłeś to po swojemu i wyszło”. Dla spokoju — „nie było żadnych reklamacji, doceniam to”.

## Połączenie z modelem zespołu
Czynnik „stopień zaspokojenia potrzeb” z modelu Lancioniego sprawdza się w rozmowie 1:1 trzema pytaniami: co w tej pracy daje ci najwięcej energii, co ją odbiera, i czego potrzebujesz ode mnie w tym miesiącu. Odpowiedzi są zwykle zgodne z dwoma pragnieniami z szesnastu.

! Nie rób z pragnień tablicy zespołu („Marek: rywalizacja, Ola: porządek”). Ludzie się zmieniają, a tablica zostaje. Zapisuj to jako notatkę roboczą do rozmowy, nie jako profil osoby.

> Pragnienia mówią, co kogo napędza. Nie mówią, co kto potrafi. Kompetencje to osobna kategoria i osobna rozmowa.`,
        key: [
          'Pragnienia służą do dopasowania zadania i formy uznania, nie do oceny ludzi.',
          'Uznanie musi być w języku pragnienia, inaczej nie działa.',
          'Trzy pytania 1:1 pokrywają czynnik „zaspokojenie potrzeb” z modelu zespołu.'
        ],
        quiz: {
          q: 'Pracownik z wysokim pragnieniem porządku dostaje projekt bez zakresu i harmonogramu. Co się stanie?',
          opts: ['Zwiększy kreatywność', 'Będzie sfrustrowany i spowolni pracę', 'Nic', 'Poprosi o podwyżkę'],
          a: 1,
          why: 'Wysoki porządek potrzebuje ram. Brak zakresu odbiera mu poczucie kontroli i wydłuża pracę, nie skraca.'
        }
      },
      {
        n: '13',
        title: 'Motywacja, która się nie wypala',
        lede: 'Trzy poziomy interwencji: system, zadanie, rozmowa — i kolejność, w której działają.',
        md: `Wypalenie najczęściej nie jest skutkiem ciężkiej pracy, a skutkiem pracy, która nie ma sensu, wpływu albo szansy na sukces. Dlatego interwencja ma trzy poziomy i trzeba je stosować w kolejności.

## Poziom 1: system
Zanim porozmawiasz z człowiekiem, sprawdź, czy system nie skazuje go na porażkę: zbyt dużo zadań, brak narzędzi, zmieniające się cele, niejasne kryteria oceny. Żadna rozmowa motywacyjna nie naprawi systemu, który marnuje wysiłek.

## Poziom 2: zadanie
Sprawdź dopasowanie zadania do pragnień (moduł 12) i do kompetencji. Jeśli ktoś robi codziennie coś, w czym jest słaby i czego nie lubi, jego spadek energii jest racjonalną odpowiedzią, nie postawą.

## Poziom 3: rozmowa
Dopiero teraz rozmowa ma sens. Struktura: co daje energię, co ją odbiera, co zmieniamy w tym miesiącu, czego potrzebujesz ode mnie. Jedna zmiana, jeden termin, jedna osoba odpowiedzialna.

## Sygnały wczesne i późne
| Wczesne | Późne |
| „nie mam na to czasu” | absencje |
| cynizm w rozmowach o klientach | rotacja |
| spadek liczby pytań | wypowiedzenia |
| odkładanie decyzji | konflikty w zespole |

> Motywacja nie jest stanem, który się „ma” albo „nie ma”. Jest wynikiem trzech rzeczy: sensu, wpływu i szansy na sukces. Wszystkie trzy są projektowalne.

! Ostatnia granica: nie każdą demotywację naprawisz jako lider. Jeśli człowiek jest wypalony klinicznie, potrzebuje pomocy specjalisty, nie kolejnego planu motywacyjnego.`,
        key: [
          'Kolejność interwencji: system → zadanie → rozmowa.',
          'Wypalenie to zwykle brak sensu, wpływu lub szansy na sukces, nie brak siły woli.',
          'Jedna zmiana, jeden termin, jedna osoba odpowiedzialna.'
        ],
        quiz: {
          q: 'Pracownik ma za dużo zadań i niejasne kryteria oceny. Od czego zaczynasz?',
          opts: ['Od rozmowy motywacyjnej', 'Od uporządkowania systemu: priorytety i kryteria', 'Od podwyżki', 'Od szkolenia'],
          a: 1,
          why: 'Rozmowa bez zmiany systemu brzmi jak prośba o większy wysiłek w warunkach, których nie da się wygrać. To najczęstszy powód, dla którego takie rozmowy nie działają.'
        }
      }
    ]
  });
})();

/* --- figury merytoryczne dopięte do modułów --- */
(function () {
  var A = window.ACADEMY;
  var MAP = {
    '09': ['img/mot-lancioni.svg', 'Czynniki wewnętrzne i zewnętrzne zespołu.'],
    '10': ['img/mot-reiss.svg', '16 pragnień Reissa — natężenie, nie typ.'],
    '11': ['img/mot-lancuch.svg', 'Pięć ogniw decyzji zakupowej.'],
  };
  A.parts.forEach(function (p) { p.modules.forEach(function (m) {
    var e = MAP[m.n]; if (!e) return;
    m.blocks = (m.blocks || []).concat([{ t: 'img', src: e[0], alt: e[1], cap: e[1] }]);
  }); });
})();
