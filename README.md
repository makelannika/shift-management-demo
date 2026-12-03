# Siivousvuorojen toiminnanohjauksen demo

Selainpohjainen minidemo siivousyrityksen työvuorojen sijaistamiseen poissaolotilanteissa.

**[Avaa demo tästä](https://shift-management-demo-dun.vercel.app/)**

## 1. Projektin tarkoitus

Projektin tavoitteena on nopeuttaa siivousyrityksen korvaavien työntekijöiden löytymistä poissaolotilanteissa.

Sovelluksen avulla työntekijät voivat ilmoittaa poissaoloistaan, tarkastella avoimia sijaisvuoroja ja hakea niitä. Esihenkilö puolestaan voi tarkastella hakemuksia, arvioida työntekijöiden soveltuvuutta ja hyväksyä valitsemansa sijaisen.

Tavoitteena on nopeuttaa ja vähentää poissaolojen käsittelyyn liittyvää manuaalista työtä sekä helpottaa sijaisuuksien hakemista.

## 2. Keskeiset ominaisuudet

### Työntekijä
- Poissaolon ilmoittaminen päivämääräkohtaisesti.
- Omien työvuorojen tarkastelu.
- Avoimien sijaisvuorojen tarkastelu.
- Oman sijaiskelpoisuuden tarkastelu.
- Hakeminen avoimiin sijaisvuoroihin.

### Esihenkilö
- Työvuorojen yleisen tilanteen tarkastelu.
- Avoimien sijaisvuorojen ja hakemusten tarkastelu.
- Hakijoiden soveltuvuuden vertailu.
- Sijaisuuksien hyväksyminen.

### Liiketoimintasäännöt ja poikkeustilanteet
- Poissaolon ilmoittaminen avaa tarvittavat sijaisuudet hakuun automaattisesti.
- Sijaiseksi hakeminen edellyttää, että työntekijällä on vuoroon vaadittavat taidot, eikä hänellä ole päällekkäistä vahvistettua työvuoroa tai poissaoloa.
- Esihenkilön hyväksyessä sijaisen, muut kyseiseen vuoroon kohdistuneet hakemukset suljetaan automaattisesti.
- Hyväksytyn sijaisen muut päällekkäiset hakemukset suljetaan automaattisesti.

## 3. Demon käyttö

Demo sisältää kuvitteelliset esimerkkityöntekijät, työvuorot, poissaolot ja sijaisuushakemukset.

Erillistä kirjautumista ei tarvita. Käyttäjäroolia voi vaihtaa sovelluksen oikean yläkulman käyttäjävalikosta. Näin sovellusta voi kokeilla sekä esihenkilön että työntekijän näkökulmasta.

Sovellus tallentaa muutokset selaimen localStorage-tallennustilaan.

## 4. Teknologiat

- React
- TypeScript
- Vite
- localStorage

## 5. Käynnistäminen paikallisesti

Vaatimukset:
- Node.js
- npm

Kloonaa repositorio:

```bash
git clone git@github.com:makelannika/shift-management-demo.git
```

Siirry projektihakemistoon:

```bash
cd shift-management-demo
```

Asenna riippuvuudet:

```bash
npm install
```

Käynnistä kehityspalvelin:

```bash
npm run dev
```

Avaa terminaalissa ilmoitettu paikallinen osoite selaimessa.


## 7. Rajaukset ja jatkokehitys

Kyseessä on rajatun laajuuden selainpohjainen demo.

Toteutuksessa on yksinkertaistettu useita ominaisuuksia:
- Poissaolo ilmoitetaan päiväkohtaisesti.
- Poissaoloilmoitukseen ei voi liittää dokumentteja.
- Soveltuvuuden arviointi perustuu rajattuihin kriteereihin.
- Esihenkilö voi täyttää sijaisuuksia vain hakemusten perusteella.
- Jokaisessa työvuorossa on yksi työntekijä.
- Käyttäjäroolien vaihtaminen on toteutettu demon käyttöä varten ilman varsinaista tunnistautumista.

Mahdollisia jatkokehityskohteita ovat tietokantaan perustuva tallennus, käyttäjähallinta ja käyttöoikeudet, laajemmat poissaolojen käsittelymahdollisuudet sekä monipuolisempi työvuorojen ja työntekijöiden hallinta.
