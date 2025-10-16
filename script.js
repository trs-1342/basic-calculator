var sonuc = document.getElementById("sonucyaz");
var Nbir = "1";
var Niki = "2";
var Nuc = "3";
var Ndort = "4";
var Nbes = "5";
var Nalti = "6";
var Nyedi = "7";
var Nsekiz = "8";
var Ndokuz = "9";
var Nsifir = "0";

function clearInput() {
  sonuc.value = "";
}

function sayi1() {
  sonuc.value += Nbir;
}
function sayi2() {
  sonuc.value += Niki;
}
function sayi3() {
  sonuc.value += Nuc;
}
function sayi4() {
  sonuc.value += Ndort;
}
function sayi5() {
  sonuc.value += Nbes;
}
function sayi6() {
  sonuc.value += Nalti;
}
function sayi7() {
  sonuc.value += Nyedi;
}
function sayi8() {
  sonuc.value += Nsekiz;
}
function sayi9() {
  sonuc.value += Ndokuz;
}
function sayi0() {
  sonuc.value += Nsifir;
}

function topla() {
  sonuc.value += "+";
}
function cikar() {
  sonuc.value += "-";
}
function carp() {
  sonuc.value += "*";
}
function bol() {
  sonuc.value += "/";
}

function hesapla() {
  try {
    sonuc.value = eval(sonuc.value);
  } catch (error) {
    sonuc.value = "Hata";
  }
}
