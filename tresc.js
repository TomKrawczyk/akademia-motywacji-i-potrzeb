window.ACADEMY = {
  id: 'motywacja',
  icon: '◆',
  kicker: 'Motywacja i potrzeby',
  title: 'Akademia Motywacji i Potrzeb',
  subtitle: 'Dlaczego ludzie robią to, co robią — i jak przełożyć to na rozmowę sprzedażową oraz pracę z zespołem. Od klasycznych teorii motywacji, przez 16 pragnień Reissa, po łańcuch potrzeb prowadzący do decyzji.',
  chips: ['Motywacja', 'Potrzeby', 'Reiss 16 pragnień', 'Łańcuch', 'Zespół'],
  stats: [{ b: '8', l: 'modułów' }, { b: '16', l: 'pragnień Reissa' }, { b: '3', l: 'poziomy potrzeb' }],
  intro: [
    { t: 'p', v: 'Sprzedaż bez zrozumienia motywacji jest zgadywaniem, która korzyść zadziała. Zarządzanie bez zrozumienia motywacji jest przekonywaniem ludzi, że pieniądze rozwiązują wszystko — a potem zdziwieniem, że najlepszy handlowiec odchodzi do konkurencji za te same pieniądze.' },
    { t: 'p', v: 'Ten kurs łączy trzy warstwy: <b>motywację</b> (co popycha człowieka), <b>potrzeby</b> (co konkretnie chce zaspokoić) i <b>język</b> (jak o tym mówić, żeby zostać usłyszanym). Osobna część dotyczy zespołu, bo te same narzędzia działają w obie strony.' }
  ],
  parts: [
    {
      name: 'Część I — Motywacja i potrzeby',
      modules: [
        {
          n: '01',
          title: 'Co naprawdę popycha ludzi',
          lede: 'Motywacja zewnętrzna, wewnętrzna i trzy potrzeby, których nie da się zastąpić premią.',
          blocks: [
            { t: 'p', v: 'Motywacja zewnętrzna to bodziec z otoczenia: prowizja, premia, konkurs, nagroda. Motywacja wewnętrzna to powód w środku: ciekawość, duma z wykonanej pracy, poczucie sensu. Bodziec zewnętrzny działa szybko i krótko. Wewnętrzny działa wolno i długo — ale nie da się go kupić.' },
            { t: 'h', v: 'Trzy potrzeby, które decydują o zaangażowaniu' },
            { t: 'tiles', items: [
              { big: 'Autonomia', lbl: '„Mam wpływ na to, jak wykonuję swoją pracę”' },
              { big: 'Kompetencja', lbl: '„Robię coś, w czym jestem coraz lepszy”' },
              { big: 'Więź', lbl: '„Jestem częścią czegoś, co ma dla mnie znaczenie”' }
            ] },
            { t: 'p', v: 'Te trzy potrzeby tworzą teorię autodeterminacji (Deci i Ryan). W praktyce menedżerskiej znaczą one tyle: jeśli odbierzesz człowiekowi wpływ, poczucie rozwoju i relacje, żadna premia tego nie zrekompensuje. Możesz dokupić wysiłek, ale nie zaangażowanie.' },
            { t: 'psy', v: '<b>Efekt nadmiernego uzasadnienia:</b> gdy za coś, co ktoś robił z wewnętrznej motywacji, zaczynasz płacić, motywacja wewnętrzna słabnie. Człowiek przestawia się z „robię, bo lubię” na „robię, bo mi płacą” — i przestaje robić, gdy płacić przestajesz.' },
            { t: 'h', v: 'Co z tego wynika dla sprzedaży' },
            { t: 'ul', v: [
              'klient nie kupuje produktu, tylko zmianę stanu: mniej stresu, więcej kontroli, lepsze samopoczucie',
              'korzyść musi trafić w jego motywację, nie w twoją („oszczędność” nie działa na kogoś, kto chce spokoju)',
              'ludzie kupują też tożsamość: kim będą po zakupie w oczach innych'
            ] },
            { t: 'quote', v: 'Nie da się zmotywować drugiego człowieka. Można tylko stworzyć warunki, w których jego własna motywacja ma po co się włączyć.' }
          ],
          key: [
            'Motywacja zewnętrzna kupuje wysiłek, wewnętrzna kupuje zaangażowanie.',
            'Autonomia, kompetencja, więź — bez nich premia nie działa.',
            'W sprzedaży sprzedajesz zmianę stanu, nie produkt.'
          ],
          quiz: {
            q: 'Handlowiec świetnie pracuje, dostaje podwyżkę, a po trzech miesiącach traci zapał. Najbardziej prawdopodobna przyczyna?',
            opts: ['Podwyżka była za mała', 'Brakuje autonomii, rozwoju albo relacji — pieniądze nie były problemem', 'Klient nie kupuje', 'Za dużo szkoleń'],
            a: 1,
            why: 'Podwyżka zaspokaja potrzebę na chwilę, po czym wraca pytanie o sens i wpływ. Jeśli ktoś traci zapał po pieniądzach, problem był wcześniej, tylko premia go maskowała.'
          }
        },
        {
          n: '02',
          title: 'Klasyczne teorie potrzeb — i ich granice',
          lede: 'Maslow, Herzberg i pytanie, które te teorie naprawdę pomagają zadać.',
          blocks: [
            { t: 'p', v: 'Piramida Maslowa jest najbardziej znanym i najmniej użytecznym narzędziem w sprzedaży. Nie dlatego, że jest błędna, ale dlatego, że nie jest hierarchią: ludzie nie czekają, aż zaspokoją niższe poziomy, żeby chcieć wyższych. Kolejność potrzeb zmienia się w zależności od człowieka i sytuacji.' },
            { t: 'h', v: 'Co z Maslowa warto zachować' },
            { t: 'p', v: 'Samą ideę, że potrzeby mają różne poziomy: <b>fizjologiczne i bezpieczeństwo</b> (koszt, pewność, gwarancja), <b>przynależność</b> („inni w branży to mają”), <b>uznanie</b> (status, prestiż), <b>samorealizacja</b> („chcę być nowoczesną firmą”). To dobra lista pytań, nie drabina.' },
            { t: 'h', v: 'Herzberg: dwie różne listy' },
            { t: 'tbl', head: ['Czynniki higieny (brak = niezadowolenie)', 'Motywatory (obecność = satysfakcja)'], rows: [
              ['wynagrodzenie, warunki pracy, polityka firmy, bezpieczeństwo zatrudnienia', 'osiągnięcia, uznanie, odpowiedzialność, rozwój, sens pracy'],
              ['ich poprawa usuwa niezadowolenie, ale nie tworzy zaangażowania', 'dopiero one tworzą chęć robienia więcej']
            ] },
            { t: 'psy', v: 'To wyjaśnia, dlaczego podwyżka „nie działa”. Podwyżka jest czynnikiem higieny: usunie niezadowolenie i to wszystko. Jeśli chcesz zaangażowania, musisz dać uznanie, odpowiedzialność i widoczny rozwój.' },
            { t: 'warn', v: '<b>Granica wszystkich teorii:</b> żadna nie mówi ci, czego chce konkretny człowiek. Mówią, o co warto zapytać. Odpowiedź zawsze pochodzi od klienta lub pracownika, nie z podręcznika.' }
          ],
          key: [
            'Maslow to lista poziomów do pytania, nie drabina do przechodzenia.',
            'Herzberg: higiena usuwa niezadowolenie, motywatory budują zaangażowanie.',
            'Teorie dają pytania. Odpowiedzi daje rozmowa.'
          ],
          quiz: {
            q: 'Zespół narzeka na wynagrodzenia. Po podwyżce narzekanie cichnie, ale wyniki nie rosną. Dlaczego?',
            opts: ['Podwyżka była za mała', 'Wynagrodzenie to czynnik higieny — usunął niezadowolenie, ale nie stworzył motywacji', 'Zespół jest niereformowalny', 'Trzeba wprowadzić konkurs'],
            a: 1,
            why: 'Herzberg dokładnie to opisuje: poprawa higieny przywraca neutralność, nie zaangażowanie. Do wzrostu wyników potrzebne są uznanie, odpowiedzialność i rozwój.'
          }
        },
        {
          n: '03',
          title: 'Od potrzeby do zakupu',
          lede: 'Trzy poziomy potrzeby w jednej decyzji zakupowej i jak je rozpoznać w rozmowie.',
          blocks: [
            { t: 'p', v: 'Każdy zakup zaspokaja potrzeby na trzech poziomach jednocześnie. <b>Funkcjonalny</b>: ma działać, obniżyć koszt, rozwiązać problem. <b>Emocjonalny</b>: ma dać spokój, ulgę, poczucie kontroli. <b>Społeczny</b>: ma dobrze wyglądać w oczach innych. Handlowiec, który mówi tylko o pierwszym, wygrywa przetargi na papierze i przegrywa decyzje.' },
            { t: 'h', v: 'Jak to słychać w rozmowie' },
            { t: 'tbl', head: ['Poziom', 'Sygnał w wypowiedzi klienta', 'Czym odpowiadasz'], rows: [
              ['Funkcjonalny', '„ile to oszczędza”, „jakie parametry”', 'liczby, wyliczenia, specyfikacja'],
              ['Emocjonalny', '„nie chcę się tym zajmować”, „boję się, że...”', 'spokój, opieka, przewidywalność, serwis'],
              ['Społeczny', '„u nas w branży”, „prezes będzie to widział”', 'referencje, prestiż, wizerunek, nowoczesność']
            ] },
            { t: 'p', v: 'W praktyce klient mówi najczęściej o funkcjonalnym, bo to bezpieczne. Emocjonalny pojawia się dopiero, gdy poczuje, że nie oceniasz. Pytanie, które otwiera ten poziom: <b>„Co się stanie, jeśli to zostanie tak, jak jest?”</b> — a potem cisza.' },
            { t: 'scene', title: 'Scenka: poziom drugi', lines: [
              { who: 'Klient', cls: 'k', text: 'Ile to da oszczędności?' },
              { who: 'Handlowiec', cls: 'c', text: 'Około 40 tysięcy rocznie. A gdyby pan policzył czas, który dziś idzie na pilnowanie rozliczeń i dostawców?' },
              { who: 'Klient', cls: 'k', text: 'To jest właśnie problem. W zeszłym roku przez awarię staliśmy trzy dni.' },
              { who: 'Handlowiec', cls: 'c', text: 'Trzy dni przestoju to więcej niż cała roczna oszczędność. Porozmawiajmy o zasilaniu awaryjnym.' }
            ], note: 'Oszczędność była argumentem wejściowym. Decyzja zapadnie na poziomie spokoju.' }
          ],
          key: [
            'Każdy zakup ma poziom funkcjonalny, emocjonalny i społeczny.',
            'Klient mówi najczęściej o funkcjonalnym, bo jest bezpieczny.',
            '„Co się stanie, jeśli nic się nie zmieni?” otwiera poziom emocjonalny.'
          ],
          quiz: {
            q: 'Które pytanie najszybciej wydobywa potrzebę emocjonalną?',
            opts: ['„Jaki macie budżet?”', '„Co się stanie, jeśli przez rok nic się nie zmieni?”', '„Ile stanowisk potrzebujecie?”', '„Kiedy chcecie podpisać?”'],
            a: 1,
            why: 'Pytanie o konsekwencję braku zmiany przenosi rozmowę z parametrów na obawę. Budżet i termin to pytania proceduralne, nie diagnostyczne.'
          }
        }
      ]
    },
    {
      name: 'Część II — Reiss: 16 pragnień',
      modules: [
        {
          n: '04',
          title: 'Szesnaście pragnień Reissa',
          lede: 'Model, który zamiast czterech typów daje szesnaście niezależnych motywacji — i dlatego jest dużo bliżej realnych ludzi.',
          blocks: [
            { t: 'p', v: 'Prof. Steven Reiss badał motywację inaczej niż większość: zapytał tysiące ludzi, co sprawia im przyjemność i co ich irytuje, a potem wyodrębnił szesnaście niezależnych pragnień. Kluczowa różnica wobec typologii: <b>człowiek ma wszystkie szesnaście</b>, tylko w różnym natężeniu. Nie ma „typu Reissa”. Jest profil.' },
            { t: 'h', v: 'Szesnaście pragnień' },
            { t: 'tbl', head: ['Pragnienie', 'W skrócie'], rows: [
              ['Władza', 'wpływ, przywództwo, kontrola'],
              ['Niezależność', 'samodzielność, brak nadzoru'],
              ['Ciekawość', 'wiedza, uczenie się, pytania'],
              ['Akceptacja', 'brak krytyki, poczucie bycia lubianym'],
              ['Porządek', 'plan, ład, przewidywalność'],
              ['Gromadzenie', 'oszczędzanie, zbieranie, posiadanie'],
              ['Honor', 'wierność zasadom i grupie'],
              ['Idealizm', 'sprawiedliwość, wartości, misja'],
              ['Kontakt społeczny', 'przebywanie z ludźmi'],
              ['Rodzina', 'bliscy, dom, opieka'],
              ['Status', 'prestiż, pozycja, uznanie'],
              ['Rywalizacja', 'wygrywanie, współzawodnictwo'],
              ['Estetyka', 'ład, piękno, forma'],
              ['Jedzenie', 'przyjemność jedzenia'],
              ['Aktywność fizyczna', 'ruch, wysiłek'],
              ['Spokój', 'bezpieczeństwo emocjonalne, brak zagrożenia']
            ] },
            { t: 'psy', v: 'Pragnienia są niezależne: ktoś może mieć jednocześnie bardzo wysoką rywalizację i bardzo wysoki idealizm. Dlatego „typ klienta” zawsze kłamie, a profil — nie.' },
            { t: 'warn', v: '<b>Nie diagnozuj Reissa z rozmowy sprzedażowej.</b> Pełny profil wymaga kwestionariusza. W sprzedaży używasz go jako listy hipotez: słuchasz, które pragnienie klient sam podkreśla, i w tym języku mówisz o ofercie.' }
          ],
          key: [
            'Reiss: 16 niezależnych pragnień, nie typy. Każdy ma wszystkie, w różnym natężeniu.',
            'Dwa pragnienia mogą być silne naraz, nawet jeśli wyglądają sprzecznie.',
            'W rozmowie używasz listy jako hipotez, nie jako diagnozy.'
          ],
          quiz: {
            q: 'Czym model Reissa różni się od typologii typu DISC?',
            opts: ['Mierzy inteligencję', 'Opisuje 16 niezależnych pragnień, których natężenie jest indywidualne', 'Dzieli ludzi na 4 typy', 'Służy tylko do rekrutacji'],
            a: 1,
            why: 'Reiss nie dzieli ludzi na kategorie. Opisuje szesnaście wymiarów motywacji, a profil to kombinacja ich natężeń — dlatego jest precyzyjniejszy niż etykieta.'
          }
        },
        {
          n: '05',
          title: 'Reiss w sprzedaży: język korzyści',
          lede: 'Ta sama oferta, powiedziana w języku gromadzenia, statusu, spokoju i porządku.',
          blocks: [
            { t: 'p', v: 'Reiss jest użyteczny w jednym konkretnym miejscu: w wyborze <b>języka korzyści</b>. Jeśli klient mówi o prestiżu, argument oszczędnościowy jest dla niego szumem. Jeśli mówi o spokoju, argument „najnowsza technologia” brzmi jak ryzyko.' },
            { t: 'h', v: 'Cztery najczęstsze pragnienia w B2B' },
            { t: 'tbl', head: ['Pragnienie', 'Jak brzmi klient', 'Argument, który trafia'], rows: [
              ['Gromadzenie', '„ile to zwróci”, „musi się liczyć”', 'zwrot, oszczędność, brak marnotrawstwa'],
              ['Status', '„chcemy być nowocześni”, „u konkurencji mają”', 'referencje, prestiż, technologia, wizerunek'],
              ['Spokój', '„nie chcę problemów”, „kto to będzie pilnował”', 'serwis, gwarancja, opieka, jedna osoba kontaktu'],
              ['Porządek', '„proszę o harmonogram”, „co dalej”', 'plan, etapy, dokumentacja, terminy']
            ] },
            { t: 'h', v: 'Jak usłyszeć pragnienie' },
            { t: 'ul', v: [
              'notuj przymiotniki i czasowniki, nie fakty — „spokojnie”, „porządnie”, „na koniec”',
              'zwróć uwagę, co klient powtarza w różnych rozmowach',
              'zapytaj wprost: „co jest dla pana w tym najważniejsze?” i nie podpowiadaj odpowiedzi',
              'sprawdź reakcją: powiedz argument i patrz, czy klient dopowiada, czy kiwa głową'
            ] },
            { t: 'quote', v: 'Sprzedaż nie polega na tym, żeby mieć lepsze argumenty. Polega na tym, żeby mieć argumenty w języku, w którym klient myśli.' },
            { t: 'warn', v: '<b>Nie etykietuj i nie mów tego na głos.</b> Klient nie ma usłyszeć „widzę, że kieruje panem status”. Ma usłyszeć argument, który do niego pasuje. Nazwanie pragnienia to twoja notatka, nie komunikat.' }
          ],
          key: [
            'Reiss służy do wyboru języka korzyści, nie do diagnozowania ludzi.',
            'Cztery pragnienia pokrywają większość rozmów B2B: gromadzenie, status, spokój, porządek.',
            'Słuchaj przymiotników i powtórzeń, nie faktów.'
          ],
          quiz: {
            q: 'Klient mówi: „Najważniejsze, żeby ktoś się tym potem zajmował, ja nie mam na to czasu”. Który argument wybierasz?',
            opts: ['Najniższa cena na rynku', 'Serwis w 48 godzin i jedna osoba kontaktowa', 'Najnowsza technologia z certyfikatem', 'Rabat przy płatności z góry'],
            a: 1,
            why: 'To język spokoju. Klient nie boi się kosztu, boi się, że zostanie sam z problemem. Opieka i odpowiedzialność trafiają bezpośrednio w tę obawę.'
          }
        },
        {
          n: '06',
          title: 'Reiss w zespole: dobór i motywatory',
          lede: 'Dlaczego jeden handlowiec kwitnie w konkursie, a drugi przy nim gaśnie — i co z tym zrobić.',
          blocks: [
            { t: 'p', v: 'W zespole Reiss wyjaśnia najczęstsze nieporozumienie: menedżer motywuje ludzi swoim profilem. Osoba z wysoką rywalizacją urządza konkursy. Osoba z wysokim spokojem organizuje stabilny grafik. Obie są przekonane, że robią dobrze, a połowa zespołu gaśnie.' },
            { t: 'tbl', head: ['Profil', 'Co motywuje', 'Co zabija'], rows: [
              ['Wysoka rywalizacja', 'ranking, cel do pobicia, „kto pierwszy”', 'brak porównania, praca bez wyniku'],
              ['Wysoki spokój', 'przewidywalność, jasne zasady, brak chaosu', 'ciągłe zmiany, presja czasu, konkursy'],
              ['Wysoka niezależność', 'własny sposób pracy, brak mikro-zarządzania', 'szczegółowa kontrola, raporty co godzinę'],
              ['Wysoki status', 'widoczne uznanie, tytuł, awans', 'anonimowość, praca bez informacji zwrotnej'],
              ['Wysoki idealizm', 'sens, wpływ, uczciwość', 'praca wbrew wartościom, ściema'],
              ['Wysoka ciekawość', 'nowe zadania, nauka, projekty', 'rutyna, powtarzalność']
            ] },
            { t: 'warn', v: '<b>Pułapka „systemu motywacyjnego”:</b> jeden mechanizm dla wszystkich to zawsze kompromis, w którym część zespołu jest niedomotywowana. Lepiej mieć dwie ścieżki (np. ranking dla rywalizacji i stabilna ścieżka jakości dla spokoju) niż jedną uśrednioną.' },
            { t: 'h', v: 'Rozmowa o motywacji w 1:1' },
            { t: 'ol', v: [
              '„Co w tej pracy sprawia ci przyjemność?” — słuchaj, nie podpowiadaj',
              '„Co cię w ostatnim miesiącu najbardziej zirytowało?” — irytacja wskazuje pragnienie',
              '„Gdybyś mógł zmienić jedną rzecz w sposobie pracy, co by to było?”',
              'ustal jeden konkret na miesiąc i wróć do niego'
            ] },
            { t: 'p', v: 'Ostatnia rzecz: model Reissa bywa nadużywany jako etykieta („on jest spokojem, więc nie da rady w sprzedaży”). Pragnienia mówią, <b>co kogo napędza</b>, nie <b>co kto potrafi</b>. Kompetencje są osobną kategorią.' }
          ],
          key: [
            'Menedżer motywuje swoim profilem — to najczęstsze źródło demotywacji w zespole.',
            'Jeden system motywacyjny dla wszystkich zawsze kogoś wyłącza.',
            'Pragnienia opisują napęd, nie kompetencje.'
          ],
          quiz: {
            q: 'Nowy handlowiec z bardzo wysoką niezależnością dostaje raport co godzinę. Co się stanie?',
            opts: ['Zwiększy wyniki dzięki kontroli', 'Zdemotywuje się — kontrola odbiera mu autonomię', 'Nic, kontrola nie ma znaczenia', 'Poprosi o podwyżkę'],
            a: 1,
            why: 'Wysoka niezależność reaguje na nadzór jak na ograniczenie. Kontrola może poprawić jakość u osoby z wysokim porządkiem, ale u osoby niezależnej działa odwrotnie.'
          }
        }
      ]
    },
    {
      name: 'Część III — Łańcuch i zespół',
      modules: [
        {
          n: '07',
          title: 'Łańcuch potrzeb: od dyskomfortu do decyzji',
          lede: 'Sekwencja, którą klient musi przejść w głowie, żeby kupić — i miejsce, w którym najczęściej się urywa.',
          blocks: [
            { t: 'p', v: 'Decyzja zakupowa nie jest momentem, jest łańcuchem. Każde ogniwo musi się domknąć, żeby klient przeszedł dalej. Jeśli któreś jest słabe, rozmowa wraca w kółko, a klient mówi „muszę to przemyśleć”.' },
            { t: 'h', v: 'Pięć ogniw' },
            { t: 'ol', v: [
              '<b>Dyskomfort</b> — „coś jest nie tak”. Klient czuje problem, ale jeszcze go nie nazwał.',
              '<b>Nazwanie</b> — „to jest problem i kosztuje mnie X”. Moment, w którym problem staje się faktem.',
              '<b>Koszt bezczynności</b> — „jeśli nic nie zrobię, będzie gorzej”. Bez tego ogniwa klient może żyć z problemem latami.',
              '<b>Wiara w rozwiązanie</b> — „to zadziała u mnie”. Tu pracują dowody: referencje, wyliczenia, wizyta u podobnego klienta.',
              '<b>Bezpieczeństwo decyzji</b> — „nie będę za to odpowiadał sam”. Gwarancja, serwis, zapisy w umowie, wsparcie w razie awarii.'
            ] },
            { t: 'tbl', head: ['Ogniwo', 'Pytanie, które je domyka'], rows: [
              ['Dyskomfort', '„Co was w tym najbardziej uwiera?”'],
              ['Nazwanie', '„Jak to nazwiecie jednym zdaniem?”'],
              ['Koszt bezczynności', '„Ile to kosztuje rocznie, jeśli zostanie tak, jak jest?”'],
              ['Wiara', '„Co musiałoby się stać, żeby pan uwierzył, że to zadziała u was?”'],
              ['Bezpieczeństwo', '„Czego potrzebuje pan, żeby czuć się bezpiecznie z tą decyzją?”']
            ] },
            { t: 'psy', v: '<b>Najczęstsza awaria łańcucha:</b> handlowiec przeskakuje z ogniwa pierwszego do czwartego. Klient mówi „coś jest nie tak z rozliczeniami”, a handlowiec od razu pokazuje rozwiązanie. Klient wtedy nie kupuje, bo nie zdążył nazwać problemu ani policzyć jego kosztu — a bez tego rozwiązanie jest tylko propozycją.' },
            { t: 'warn', v: '<b>Nie da się pominąć ogniwa trzeciego.</b> Jeśli klient nie widzi kosztu bezczynności, każda oferta będzie droga. To tam, a nie w cenie, leży większość oporu.' }
          ],
          key: [
            'Pięć ogniw: dyskomfort, nazwanie, koszt bezczynności, wiara, bezpieczeństwo.',
            'Każde ogniwo ma jedno pytanie, które je domyka.',
            'Przeskok z problemu prosto do rozwiązania to najczęstsza przyczyna „muszę przemyśleć”.'
          ],
          quiz: {
            q: 'Klient mówi „muszę to przemyśleć”. Które ogniwo najprawdopodobniej nie zostało domknięte?',
            opts: ['Dyskomfort', 'Koszt bezczynności albo bezpieczeństwo decyzji', 'Wiara w produkt', 'Cena'],
            a: 1,
            why: '„Przemyślę” znaczy najczęściej: nie policzyłem, ile mnie to kosztuje, albo boję się odpowiedzialności. Cena rzadko jest przyczyną, gdy dwa wcześniejsze ogniwa są mocne.'
          }
        },
        {
          n: '08',
          title: 'Zespół: od motywacji do planu',
          lede: 'Diagnoza demotywacji, trzy poziomy interwencji i szablon planu motywacyjnego dla jednej osoby.',
          blocks: [
            { t: 'p', v: 'Demotywacja ma najczęściej jedną z pięciu przyczyn: brak sensu, brak wpływu, brak kompetencji, brak uznania albo konflikt w zespole. Każda wymaga innego ruchu. Podwyżka jest odpowiedzią tylko na jedną z nich i to rzadko właściwą.' },
            { t: 'tbl', head: ['Objaw', 'Prawdopodobna przyczyna', 'Ruch menedżera'], rows: [
              ['„To i tak nic nie zmieni”', 'brak wpływu', 'oddać decyzję w jednym obszarze'],
              ['„Nie umiem tego zrobić”', 'brak kompetencji', 'szkolenie i wspólny pierwszy raz'],
              ['„Nikt tego nie zauważa”', 'brak uznania', 'konkretne uznanie publiczne, nie ogólne'],
              ['„Nie wiem, po co to robimy”', 'brak sensu', 'pokazać efekt końcowy i odbiorcę pracy'],
              ['„Nie mogę z nim pracować”', 'konflikt', 'rozmowa dwustronna z ustaleniem formatu']
            ] },
            { t: 'h', v: 'Szablon planu motywacyjnego (jedna osoba, jedna strona)' },
            { t: 'ul', v: [
              '<b>Co go napędza</b> — dwa pragnienia z rozmowy 1:1, jego słowami',
              '<b>Co go blokuje</b> — jedna konkretna przeszkoda, nie lista',
              '<b>Jeden cel na 30 dni</b> — mierzalny, w jego kompetencjach',
              '<b>Co ja robię jako menedżer</b> — usunięcie przeszkody, termin, forma wsparcia',
              '<b>Jak pozna, że mu wyszło</b> — konkretne uznanie, nie „docenimy”'
            ] },
            { t: 'quote', v: 'Zaangażowanie nie powstaje z prezentacji o strategii. Powstaje z jednej rozmowy, w której człowiek czuje, że jego motywacja została nazwana po imieniu.' },
            { t: 'p', v: 'Ostatnia uwaga o granicach: motywacji nie da się „wdrożyć” drugiemu człowiekowi. Można usunąć przeszkody i dać uznanie. Reszta należy do niego — i to jest zdrowe, bo odpowiedzialność za własną motywację jest częścią dorosłej pracy.' }
          ],
          key: [
            'Pięć przyczyn demotywacji, pięć różnych ruchów — pieniądze są tylko jednym z nich.',
            'Plan motywacyjny mieści się na jednej stronie i ma jeden cel na 30 dni.',
            'Uznanie musi być konkretne. „Doceniamy” nie jest uznaniem.'
          ],
          quiz: {
            q: 'Pracownik mówi „nikt tego nie zauważa”. Najlepsza reakcja?',
            opts: ['Podwyżka', 'Konkretne uznanie za nazwany efekt, publicznie', 'Szkolenie', 'Zmiana zakresu obowiązków'],
            a: 1,
            why: 'Objaw wskazuje na brak uznania. Konkretne, nazwane uznanie (co, kiedy, jaki efekt) działa natychmiast. Ogólne pochwały są odbierane jako uprzejmość.'
          }
        }
      ]
    }
  ]
};
