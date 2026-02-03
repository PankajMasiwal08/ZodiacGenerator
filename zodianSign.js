import { LightningElement,track } from 'lwc';

export default class FirstP extends LightningElement {

  @track userProfile={};
  zodiac_signs = [
  {
    sign: 'Capricorn',
    start: { day: 22, month: 12 },
    end: { day: 19, month: 1 }
  },
  {
    sign: 'Aquarius',
    start: { day: 20, month: 1 },
    end: { day: 18, month: 2 }
  },
  {
    sign: 'Pisces',
    start: { day: 19, month: 2 },
    end: { day: 20, month: 3 }
  },
  {
    sign: 'Aries',
    start: { day: 21, month: 3 },
    end: { day: 19, month: 4 }
  },
  {
    sign: 'Taurus',
    start: { day: 20, month: 4 },
    end: { day: 20, month: 5 }
  },
  {
    sign: 'Gemini',
    start: { day: 21, month: 5 },
    end: { day: 20, month: 6 }
  },
  {
    sign: 'Cancer',
    start: { day: 21, month: 6 },
    end: { day: 22, month: 7 }
  },
  {
    sign: 'Leo',
    start: { day: 23, month: 7 },
    end: { day: 22, month: 8 }
  },
  {
    sign: 'Virgo',
    start: { day: 23, month: 8 },
    end: { day: 22, month: 9 }
  },
  {
    sign: 'Libra',
    start: { day: 23, month: 9 },
    end: { day: 22, month: 10 }
  },
  {
    sign: 'Scorpio',
    start: { day: 23, month: 10 },
    end: { day: 21, month: 11 }
  },
  {
    sign: 'Sagittarius',
    start: { day: 22, month: 11 },
    end: { day: 21, month: 12 }
  }
];


  name;
  birthDate;


  handleNameChange(event) {
this.name=event.target.value;
}
  handleBirthDateChange(event) {
this.birthDate=event.target.value;
}

  handleSubmit() {
const userBirthDate = new Date(this.birthDate);
const day = userBirthDate.getDate();
const month = userBirthDate.getMonth() + 1;  

   this.userProfile= this.checkZodiacSign(day,month)
  }

  checkZodiacSign(day, month) {
    for (let i = 0; i < this.zodiac_signs.length; i++) {
      const sign = this.zodiac_signs[i];
      if (
        (month === sign.start.month && day >= sign.start.day) ||
        (month === sign.end.month && day <= sign.end.day)
      ) {
        return sign.sign;
      }

}}}


