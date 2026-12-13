// Μάθημα 507, Εργασία, Θέμα 5: Το μουσείο σε 45 λεπτά
// ΔΕΔΟΜΕΝΑ ΑΣΚΗΣΗΣ: ένα αρχαιολογικό μουσείο, ΤΟΠΙΚΟ σύστημα σε μέτρα (0,0 η νοτιοδυτική γωνία του κτηρίου). Φανταστικός τόπος, δεν αντιστοιχεί σε πραγματική περιοχή.
// Μορφή όπως το campus.js: κάθε δρόμος έχει σημεία [X, Y] από την αρχή ως το τέλος.
// Οι δρόμοι ενώνονται ΜΟΝΟ στα άκρα τους (ανοχή για ίδιο κόμβο: 0.5 μέτρα).
// Κάθε σημείο ενδιαφέροντος βρίσκεται ακριβώς πάνω σε κόμβο του δικτύου.
// Στον χάρτη δεν χρειάζεται υπόβαθρο: η κάτοψη είναι όλος ο χάρτης.
// Οι αίθουσες 8 και 9 είναι σε εξώστη: φτάνετε με τη σκάλα (skala: true) ή με τον ανελκυστήρα.
// Ταχύτητα επισκέπτη περίπου 0.8 m/s, και περίπου 2 λεπτά μπροστά σε κάθε έκθεμα.

// Οι διάδρομοι μέσα στο μουσείο (κέντρο αίθουσας, πόρτες, εκθέματα)
const dromoi = [
  {"kodikos": "Μ1", "odos": "diadromos", "simeia": [[32.0, 5.0], [32, 10]], "monodromos": false, "skala": false},
  {"kodikos": "Μ2", "odos": "diadromos", "simeia": [[32, 10], [32.0, 18.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ3", "odos": "diadromos", "simeia": [[10.0, 18.0], [20, 18]], "monodromos": false, "skala": false},
  {"kodikos": "Μ4", "odos": "diadromos", "simeia": [[20, 18], [32.0, 18.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ5", "odos": "diadromos", "simeia": [[32.0, 18.0], [44, 18]], "monodromos": false, "skala": false},
  {"kodikos": "Μ6", "odos": "diadromos", "simeia": [[44, 18], [54.0, 18.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ7", "odos": "diadromos", "simeia": [[54.0, 18.0], [64, 18]], "monodromos": false, "skala": false},
  {"kodikos": "Μ8", "odos": "diadromos", "simeia": [[64, 18], [72.0, 27.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ9", "odos": "diadromos", "simeia": [[10.0, 18.0], [10, 26]], "monodromos": false, "skala": false},
  {"kodikos": "Μ10", "odos": "diadromos", "simeia": [[10, 26], [10.0, 35.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ11", "odos": "diadromos", "simeia": [[32.0, 18.0], [32, 26]], "monodromos": false, "skala": false},
  {"kodikos": "Μ12", "odos": "diadromos", "simeia": [[32, 26], [32.0, 35.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ13", "odos": "diadromos", "simeia": [[10.0, 35.0], [20, 36]], "monodromos": false, "skala": false},
  {"kodikos": "Μ14", "odos": "diadromos", "simeia": [[20, 36], [32.0, 35.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ15", "odos": "diadromos", "simeia": [[32.0, 35.0], [44, 36]], "monodromos": false, "skala": false},
  {"kodikos": "Μ16", "odos": "diadromos", "simeia": [[44, 36], [54.0, 35.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ17", "odos": "diadromos", "simeia": [[54.0, 35.0], [64, 36]], "monodromos": false, "skala": false},
  {"kodikos": "Μ18", "odos": "diadromos", "simeia": [[64, 36], [72.0, 27.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ19", "odos": "diadromos", "simeia": [[54.0, 18.0], [54, 26]], "monodromos": false, "skala": false},
  {"kodikos": "Μ20", "odos": "diadromos", "simeia": [[54, 26], [54.0, 35.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ21", "odos": "diadromos", "simeia": [[32.0, 50.0], [44, 50]], "monodromos": false, "skala": false},
  {"kodikos": "Μ22", "odos": "diadromos", "simeia": [[44, 50], [54.0, 50.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ23", "odos": "diadromos", "simeia": [[32.0, 35.0], [32.0, 43.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ24", "odos": "σκάλα (12 σκαλοπάτια)", "simeia": [[32.0, 43.0], [32.0, 45.0]], "monodromos": false, "skala": true},
  {"kodikos": "Μ25", "odos": "diadromos", "simeia": [[32.0, 45.0], [32.0, 50.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ26", "odos": "diadromos", "simeia": [[54.0, 35.0], [62.0, 42.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ27", "odos": "ανελκυστήρας", "simeia": [[62.0, 42.0], [62.0, 46.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ28", "odos": "diadromos", "simeia": [[62.0, 46.0], [54.0, 50.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ29", "odos": "προς έκθεμα", "simeia": [[10.0, 18.0], [5.0, 14.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ30", "odos": "προς έκθεμα", "simeia": [[10.0, 18.0], [14.0, 22.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ31", "odos": "προς έκθεμα", "simeia": [[32.0, 18.0], [26.0, 22.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ32", "odos": "προς έκθεμα", "simeia": [[32.0, 18.0], [39.0, 14.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ33", "odos": "προς έκθεμα", "simeia": [[54.0, 18.0], [48.0, 22.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ34", "odos": "προς έκθεμα", "simeia": [[54.0, 18.0], [60.0, 14.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ35", "odos": "προς έκθεμα", "simeia": [[10.0, 35.0], [5.0, 40.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ36", "odos": "προς έκθεμα", "simeia": [[10.0, 35.0], [15.0, 30.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ37", "odos": "προς έκθεμα", "simeia": [[32.0, 35.0], [26.0, 40.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ38", "odos": "προς έκθεμα", "simeia": [[32.0, 35.0], [38.0, 30.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ39", "odos": "προς έκθεμα", "simeia": [[54.0, 35.0], [48.0, 40.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ40", "odos": "προς έκθεμα", "simeia": [[54.0, 35.0], [58.0, 30.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ41", "odos": "προς έκθεμα", "simeia": [[72.0, 27.0], [72.0, 40.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ42", "odos": "προς έκθεμα", "simeia": [[72.0, 27.0], [72.0, 16.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ43", "odos": "προς έκθεμα", "simeia": [[32.0, 50.0], [25.0, 52.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ44", "odos": "προς έκθεμα", "simeia": [[32.0, 50.0], [39.0, 48.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ45", "odos": "προς έκθεμα", "simeia": [[54.0, 50.0], [49.0, 52.0]], "monodromos": false, "skala": false},
  {"kodikos": "Μ46", "odos": "προς έκθεμα", "simeia": [[54.0, 50.0], [59.0, 49.0]], "monodromos": false, "skala": false},
];

// Οι αίθουσες ως κλειστά πολύγωνα
const aithouses = [
  {"onoma": "Είσοδος και ταμείο", "perigramma": [[24, 0], [40, 0], [40, 10], [24, 10], [24, 0]]},
  {"onoma": "Αίθουσα 1: Προϊστορία", "perigramma": [[0, 10], [20, 10], [20, 26], [0, 26], [0, 10]]},
  {"onoma": "Αίθουσα 2: Αρχαϊκή εποχή", "perigramma": [[20, 10], [44, 10], [44, 26], [20, 26], [20, 10]]},
  {"onoma": "Αίθουσα 3: Κλασική γλυπτική", "perigramma": [[44, 10], [64, 10], [64, 26], [44, 26], [44, 10]]},
  {"onoma": "Αίθουσα 4: Ταφικά ευρήματα", "perigramma": [[0, 26], [20, 26], [20, 44], [0, 44], [0, 26]]},
  {"onoma": "Αίθουσα 5: Χρυσός της Μακεδονίας", "perigramma": [[20, 26], [44, 26], [44, 44], [20, 44], [20, 26]]},
  {"onoma": "Αίθουσα 6: Ελληνιστική πόλη", "perigramma": [[44, 26], [64, 26], [64, 44], [44, 44], [44, 26]]},
  {"onoma": "Αίθουσα 7: Ρωμαϊκά χρόνια", "perigramma": [[64, 10], [80, 10], [80, 44], [64, 44], [64, 10]]},
  {"onoma": "Αίθουσα 8: Νομίσματα (εξώστης)", "perigramma": [[20, 44], [44, 44], [44, 56], [20, 56], [20, 44]]},
  {"onoma": "Αίθουσα 9: Βυζάντιο (εξώστης)", "perigramma": [[44, 44], [64, 44], [64, 56], [44, 56], [44, 44]]},
];

// Τα εκθέματα: κωδικός, όνομα, αίθουσα, X, Y
const ekthemata = [
  {"kodikos": "Ε1", "onoma": "Πήλινο ειδώλιο γυναικείας μορφής", "aithousa": "Αίθουσα 1: Προϊστορία", "X": 5.0, "Y": 14.0},
  {"kodikos": "Ε2", "onoma": "Λίθινα εργαλεία από οικισμό λίμνης", "aithousa": "Αίθουσα 1: Προϊστορία", "X": 14.0, "Y": 22.0},
  {"kodikos": "Ε3", "onoma": "Κούρος από ιερό", "aithousa": "Αίθουσα 2: Αρχαϊκή εποχή", "X": 26.0, "Y": 22.0},
  {"kodikos": "Ε4", "onoma": "Αμφορέας με μαύρες μορφές", "aithousa": "Αίθουσα 2: Αρχαϊκή εποχή", "X": 39.0, "Y": 14.0},
  {"kodikos": "Ε5", "onoma": "Επιτύμβια στήλη νέου αθλητή", "aithousa": "Αίθουσα 3: Κλασική γλυπτική", "X": 48.0, "Y": 22.0},
  {"kodikos": "Ε6", "onoma": "Κεφαλή θεάς", "aithousa": "Αίθουσα 3: Κλασική γλυπτική", "X": 60.0, "Y": 14.0},
  {"kodikos": "Ε7", "onoma": "Χάλκινη περικεφαλαία", "aithousa": "Αίθουσα 4: Ταφικά ευρήματα", "X": 5.0, "Y": 40.0},
  {"kodikos": "Ε8", "onoma": "Ζωγραφιστή λάρνακα", "aithousa": "Αίθουσα 4: Ταφικά ευρήματα", "X": 15.0, "Y": 30.0},
  {"kodikos": "Ε9", "onoma": "Χρυσό στεφάνι βελανιδιάς", "aithousa": "Αίθουσα 5: Χρυσός της Μακεδονίας", "X": 26.0, "Y": 40.0},
  {"kodikos": "Ε10", "onoma": "Χρυσή λάρνακα με αστέρι", "aithousa": "Αίθουσα 5: Χρυσός της Μακεδονίας", "X": 38.0, "Y": 30.0},
  {"kodikos": "Ε11", "onoma": "Ψηφιδωτό δάπεδο με κυνήγι", "aithousa": "Αίθουσα 6: Ελληνιστική πόλη", "X": 48.0, "Y": 40.0},
  {"kodikos": "Ε12", "onoma": "Μακέτα της αγοράς", "aithousa": "Αίθουσα 6: Ελληνιστική πόλη", "X": 58.0, "Y": 30.0},
  {"kodikos": "Ε13", "onoma": "Άγαλμα αυτοκράτορα", "aithousa": "Αίθουσα 7: Ρωμαϊκά χρόνια", "X": 72.0, "Y": 40.0},
  {"kodikos": "Ε14", "onoma": "Σαρκοφάγος με Αμαζόνες", "aithousa": "Αίθουσα 7: Ρωμαϊκά χρόνια", "X": 72.0, "Y": 16.0},
  {"kodikos": "Ε15", "onoma": "Θησαυρός αργυρών τετράδραχμων", "aithousa": "Αίθουσα 8: Νομίσματα (εξώστης)", "X": 25.0, "Y": 52.0},
  {"kodikos": "Ε16", "onoma": "Χρυσός στατήρας", "aithousa": "Αίθουσα 8: Νομίσματα (εξώστης)", "X": 39.0, "Y": 48.0},
  {"kodikos": "Ε17", "onoma": "Φορητή εικόνα Παναγίας", "aithousa": "Αίθουσα 9: Βυζάντιο (εξώστης)", "X": 49.0, "Y": 52.0},
  {"kodikos": "Ε18", "onoma": "Ασημένιο θυμιατήρι", "aithousa": "Αίθουσα 9: Βυζάντιο (εξώστης)", "X": 59.0, "Y": 49.0},
];
