export const roleTitle = "Lead wdrożeń AI";
export const companyName = "Pracownia Procesów";

export const requirements = [
  {
    title: "Zakres pilotażu",
    description: "Ustalasz zakres i kolejność pilotażu w ramach zatwierdzonego budżetu.",
  },
  {
    title: "Zgoda sponsora",
    description: "Przy istotnej zmianie zakresu lub wydatków uzyskujesz zgodę sponsora.",
  },
  {
    title: "Utrzymanie po wdrożeniu",
    description: "Uzgadniasz z zespołem operacyjnym, kto przejmie utrzymanie po pilotażu.",
  },
] as const;

export const questions = [
  "Jaką decyzję podjęto podczas wdrożenia i jaka była Twoja rola?",
  "Jak wyglądały uzgodnienia dotyczące zakresu i budżetu?",
  "Co stało się z rozwiązaniem po pilotażu?",
] as const;

export const cases = [
  {
    id: "L1",
    name: "Klara Wysocka",
    message:
      "Chcę rozwijać rozwiązania AI dla zespołów operacyjnych. Pracowałam przy pilotażu, który porządkował obsługę zgłoszeń klientów.",
    cv: "2022–2026 · Kierowniczka projektów operacyjnych, Linia Usług\nProjekty usprawniające obsługę klienta. Współpraca z zespołem danych, operacjami i sponsorem biznesowym.\n2019–2022 · Analityczka procesów, Studio Operacji",
    answers: [
      "Wybrałam zespół obsługi zgłoszeń do pierwszego pilotażu, bo miał gotowe dane. Ustaliłam kolejność prac i ograniczyłam zakres do trzech typów spraw.",
      "Mogłam przesuwać pracę między zadaniami w ramach ustalonego limitu. Gdy drugi dział poprosił o rozszerzenie, przed decyzją przedstawiłam sponsorowi koszt i dwie opcje. Sponsor zatwierdził dodatkowe środki.",
      "Przed zakończeniem ustaliłam z kierowniczką operacji, kto co tydzień sprawdza wyniki i kto obsługuje zgłoszenia o błędach.",
    ],
  },
  {
    id: "L2",
    name: "Tomasz Bednarek",
    message:
      "Zgłaszam się po doświadczeniu w pilotażu AI dla zespołu obsługi. Pracowałem nad harmonogramem i przygotowywałem materiały na spotkania projektowe.",
    cv: "2021–2026 · Koordynator projektów, Zespół Wdrożeń\nWarsztaty procesowe, estymacje i harmonogramy dla projektów obsługi klienta.\n2018–2021 · Specjalista ds. usprawnień, Serwis Północ",
    answers: [
      "Prowadziłem warsztaty i przygotowałem rekomendację rozpoczęcia pilotażu w jednym dziale. Na spotkaniu zamknięto zakres i ustalono kolejność prac zgodną z moją rekomendacją.",
      "Sporządziłem estymację rozszerzenia i pokazałem ją sponsorowi. Po spotkaniu uaktualniłem harmonogram i plan wydatków.",
      "Uzgodniłem z liderką operacji, że jej zespół przejmie cotygodniowy przegląd błędów. Przygotowałem dla nich instrukcję.",
    ],
  },
  {
    id: "L3",
    name: "Maja Różycka",
    message:
      "Chcę objąć rolę Lead po kilku latach pracy przy projektach danych. Brałam udział w pilotażu klasyfikacji zgłoszeń dla dwóch zespołów.",
    cv: "2022–2026 · Analityczka danych, Pracownia Zgłoszeń\nPrzygotowanie zbiorów danych, analiza błędów klasyfikacji i prezentowanie wyników.\n2020–2022 · Młodsza analityczka operacyjna, Obsługa Partnerów",
    answers: [
      "Przygotowałam analizę danych dla dwóch zespołów. Dyrektor wybrał zespół do pilotażu i ustalał kolejność zadań. Zgodnie z jego decyzjami przygotowywałam zestawy danych i sprawdzałam wyniki klasyfikacji.",
      "Dyrektor prowadził rozmowy ze sponsorem, podejmował decyzje o zmianie zakresu i przekazywał mi ustalenia. Nie dysponowałam budżetem pilotażu.",
      "Po ostatniej prezentacji przekazałam wyniki dyrektorowi. Nie brałam udziału w ustaleniach dotyczących utrzymania.",
    ],
  },
  {
    id: "L4",
    name: "Adam Sokołowski",
    message:
      "Mam doświadczenie w prowadzeniu pilotaży automatyzacji. Ostatni projekt dotyczył klasyfikacji wniosków i wymagał współpracy z operacjami.",
    cv: "2020–2026 · Kierownik projektów automatyzacji, Centrum Procesów\nPilotaże klasyfikacji wniosków, pomiary błędów i przekazania dokumentacji.\n2017–2020 · Specjalista ds. procesów, Biuro Obsługi",
    answers: [
      "W ramach przyznanego budżetu ustaliłem, że zaczynamy od dwóch typów zgłoszeń w jednym zespole. Rozszerzenie na kolejny typ odłożyłem do czasu pomiaru błędów.",
      "Gdy test wykazał potrzebę dodatkowych prac, przedstawiłem sponsorowi możliwy zakres i koszty. Sponsor zatwierdził zwiększenie budżetu, a ja przeplanowałem kolejność prac.",
      "Po pilotażu zorganizowałem przekazanie dokumentacji do operacji. Temat utrzymania omawialiśmy na tym spotkaniu.",
    ],
  },
] as const;

export type ComparisonCase = (typeof cases)[number];

export const orders = [
  { cases: [0, 1, 3, 2], treatment: [false, true, true, false] },
  { cases: [1, 2, 0, 3], treatment: [true, false, false, true] },
  { cases: [2, 3, 1, 0], treatment: [true, false, false, true] },
  { cases: [3, 0, 2, 1], treatment: [false, true, true, false] },
].map((order) =>
  order.cases.map((index, position) => ({
    candidate: cases[index],
    treatment: order.treatment[position],
  })),
);
