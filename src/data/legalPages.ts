import { firstContactNote } from './mediation';

export type LegalPageData = {
  title: string;
  intro: string;
  description: string;
  sections: Array<{ title: string; paragraphs: string[] }>;
};

export const legalPages: Record<string, LegalPageData> = {
  '/polityka-prywatnosci': {
    title: 'Polityka prywatności',
    intro: 'Zasady przetwarzania danych na stronie Pismo w Sprawie i przy pierwszym kontakcie w sprawie mediacji.',
    description: 'Polityka prywatności Pismo w Sprawie: kto jest administratorem danych, w jakim celu je przetwarzamy, jak długo przechowujemy i jakie masz prawa.',
    sections: [
      {
        title: '§ 1. Administrator Danych Osobowych',
        paragraphs: [
          'Właścicielką strony i administratorką Twoich danych osobowych jest Karolina Zdrojek, prowadząca działalność nierejestrowaną w zakresie mediacji pod nazwą Pismo w Sprawie.',
          'W sprawach związanych z ochroną danych osobowych możesz skontaktować się z Administratorem pod adresem e-mail: pismowsprawie@gmail.com.',
        ],
      },
      {
        title: '§ 2. Zakres i cel przetwarzania danych',
        paragraphs: [
          'Strona ma charakter informacyjny (tzw. wizytówka). Nie posiadamy formularzy kontaktowych, kont użytkowników ani nie wysyłamy newsletterów. Twoje dane przetwarzamy w minimalnym zakresie w dwóch przypadkach:',
          'Kontakt mailowy: gdy piszesz w sprawie mediacji, przetwarzam Twój adres e-mail, dane podane w wiadomości i jej treść, aby odpowiedzieć oraz uzgodnić ewentualne warunki mediacji.',
          'Podstawa: działania przed zawarciem umowy podejmowane na Twoje żądanie (art. 6 ust. 1 lit. b RODO) albo uzasadniony interes polegający na odpowiedzi na pozostałą korespondencję (art. 6 ust. 1 lit. f RODO).',
          firstContactNote,
          'Ta polityka dotyczy korzystania ze strony i pierwszego kontaktu. Informację o przetwarzaniu danych w ramach postępowania mediacyjnego przekazuję uczestnikom osobno przed rozpoczęciem mediacji.',
          'Dane techniczne: przeglądarka przekazuje serwerowi m.in. adres IP i dane żądania. Dostawca hostingu może przetwarzać je w związku z dostarczeniem strony i zapewnieniem jej bezpieczeństwa.',
          'Podstawa prawna: Art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes Administratora).',
        ],
      },
      {
        title: '§ 3. Odbiorcy danych',
        paragraphs: ['Obsługa strony i korespondencji korzysta z usług hostingu i poczty elektronicznej. Link do TikToka prowadzi do zewnętrznego serwisu, który po otwarciu przetwarza dane na własnych zasadach.'],
      },
      {
        title: '§ 4. Okres przechowywania danych',
        paragraphs: [
          'Korespondencję dotyczącą zapytania przechowuję przez czas potrzebny do jego obsługi, a dłużej tylko wtedy, gdy jest to potrzebne do wykazania ustaleń lub obrony przed roszczeniami.',
        ],
      },
      {
        title: '§ 5. Twoje prawa',
        paragraphs: ['Zgodnie z RODO przysługuje Ci prawo do: dostępu do swoich danych oraz otrzymania ich kopii, sprostowania (poprawiania) swoich danych, usunięcia danych, ograniczenia przetwarzania danych, wniesienia sprzeciwu wobec przetwarzania danych oraz wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa), jeśli uznasz, że przetwarzanie narusza przepisy prawa.'],
      },
      {
        title: '§ 6. Pliki Cookies (Ciasteczka)',
        paragraphs: [
          'Strona może wykorzystywać pliki cookies (niewielkie pliki tekstowe zapisywane na Twoim urządzeniu).',
          'Wykorzystujemy je wyłącznie w celach technicznych, niezbędnych do prawidłowego wyświetlania zawartości strony. Nie wykorzystujemy cookies śledzących ani reklamowych.',
          'Jeżeli nie wyrażasz zgody na używanie plików cookies, możesz w każdej chwili zmienić ustawienia swojej przeglądarki internetowej (zablokować automatyczną obsługę plików cookies).',
        ],
      },
      {
        title: '§ 7. Postanowienia końcowe',
        paragraphs: ['Ta informacja dotyczy bieżącego sposobu działania strony. Zmiany zakresu usług lub narzędzi obsługi danych wymagają jej aktualizacji.'],
      },
    ],
  },
  '/nota-prawna': {
    title: 'O stronie i prawach autorskich',
    intro: 'Pismo w Sprawie to strona Karoliny Zdrojek, która prowadzi nierejestrowaną działalność w zakresie mediacji.',
    description: 'Informacje o stronie Pismo w Sprawie: zakres działalności mediacyjnej, edukacyjny charakter bloga i e-booka oraz prawa autorskie do materiałów.',
    sections: [
      {
        title: '§ 1. Prawa autorskie',
        paragraphs: [
          'Prawa do materiałów własnych na stronie Pismo w Sprawie przysługują Karolinie Zdrojek. Materiały innych twórców, w tym zdjęcia i grafiki, zostały wykorzystane na odpowiednich podstawach, w szczególności na podstawie licencji.',
          'Treści te podlegają ochronie prawnej zgodnie z ustawą z dnia 4 lutego 1994 r. o prawie autorskim i prawach pokrewnych.',
          'Korzystanie z materiałów wykraczające poza licencję lub dozwolony użytek wymaga zgody osoby uprawnionej.',
        ],
      },
      {
        title: '§ 2. Charakter treści i zakres działalności',
        paragraphs: [
          'Na stronie można zapoznać się z zakresem mediacji i zapytać o możliwość spotkania. Warunki prowadzenia oraz cenę strony uzgadniają przed rozpoczęciem mediacji.',
          'Blog, artykuły i e-book mają charakter edukacyjny. Nie stanowią indywidualnej porady ani oferty sporządzania pism, analizowania umów lub reprezentowania którejkolwiek ze stron.',
        ],
      },
    ],
  },
  '/wazne-informacje': {
    title: 'Ważne informacje o mediacji',
    intro: 'Zasady mediacji pozasądowej w Pismo w Sprawie. Mediacje prowadzi Karolina Zdrojek w ramach działalności nierejestrowanej.',
    description: 'Zasady mediacji w Pismo w Sprawie: dobrowolność, bezstronność, poufność, uzgodnienie opłat, rezygnacja i sposób zgłoszenia reklamacji.',
    sections: [
      { title: '§ 1. Zgłoszenie i zgoda stron', paragraphs: [firstContactNote, 'Wysłanie zapytania nie oznacza przyjęcia sprawy. Mediacja rozpoczyna się po wyrażeniu zgody przez strony i uzgodnieniu warunków.'] },
      { title: '§ 2. Bezstronność i poufność', paragraphs: ['Mediator nie rozstrzyga sporu, nie reprezentuje stron i nie udziela im porad prawnych. Okoliczności ujawnione w mediacji są objęte poufnością w granicach obowiązujących przepisów.'] },
      { title: '§ 3. Koszty i organizacja spotkania', paragraphs: ['Przed rozpoczęciem strony otrzymują informację o cenie, sposobie rozliczenia, terminie i formie spotkania. Dodatkowe spotkania i związane z nimi koszty wymagają uzgodnienia.'] },
      { title: '§ 4. Rezygnacja, ugoda i odstąpienie', paragraphs: ['Każda strona może zrezygnować z udziału w mediacji. Spotkanie może zakończyć się wspólnymi ustaleniami albo bez ugody. Mediacja nie gwarantuje rozstrzygnięcia.', 'Rezygnacja z udziału w rozmowach nie jest tym samym co ustawowe odstąpienie od umowy. Przy odpłatnej umowie zawartej na odległość konsument ma co do zasady 14 dni na odstąpienie. Zasady skorzystania z tego prawa i wcześniejszego rozpoczęcia usługi są przekazywane przed zawarciem umowy.'] },
      { title: '§ 5. Reklamacje', paragraphs: ['Reklamację możesz zgłosić mailowo na adres pismowsprawie@gmail.com. Opisz, czego dotyczy zgłoszenie, i podaj informacje umożliwiające jego identyfikację, bez niepotrzebnych danych wrażliwych. Na reklamację odpowiadam w ciągu 14 dni od otrzymania.'] },
    ],
  },
};
