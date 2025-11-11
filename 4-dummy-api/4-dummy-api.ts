import axios from 'axios';

/** Описываем координаты адреса */
interface ICordinatesAddress {
  /** Широта */
  lat: number;
  /** Долгота */
  lng: number;
}

/** Описание детализации адреса */
interface IAddressDetails {
  /** Адрес дома/здания */
  address: `${number} ${string}`;
  /** Наименование города */
  city: string;
  /** Наименование штата */
  state: string;
  /** Код штата */
  stateCode: string;
  /** Индекс почтового адреса */
  postalCode: `${number}`;
  /** Координаты адреса */
  coordinates: ICordinatesAddress;
  /** Наименование страны */
  country: string;
}

/** Описание детализации компании */
interface ICompanyDetails {
  /** Тип должности в компании */
  department: string;
  /** Наименование компании */
  name: string;
  /** Наименование должности */
  title: string;
  /** Адрес компании */
  address: IAddressDetails;
}

/** Описание детализации банковских данных */
interface IBankDetails {
  /** Окончание действия банковской карты */
  cardExpire: `${number}/${number}`;
  /** Номер карты */
  cardNumber: `${number}`;
  /** Принадлежность карты к определённой платёжной системе */
  cardType: string;
  /** Валюта */
  currency: string;
  /** Международный номер банковского счёта (IBAN) */
  iban: string;
}

/** Описание крипто  */
interface ICryptoDetails {
  /** Наименование криптовалюты */
  coin: string;
  /** Хэш адресс кошелька в система blockchain */
  wallet: string;
  /** Сеть кошелька */
  network: string;
}

/** Описание детализации по волосам */
interface IHairDetails {
  /** Цвет волос */
  color: EColors;
  /** Тип волос */
  type: ETypesHair;
}

/** Варианты ролей в системе */
enum ERole {
  /** Админ */
  Admin = 'admin',
  /** Модератор */
  Moderator = 'Moderator',
  /** Пользователь */
  User = 'user',
}

/** Варианты цветов */
enum EColors {
  /** зелёный */
  Green = 'Green',
  /** красный */
  Red = 'Red',
  /** ореховый */
  Hazel = 'Hazel',
  /** янтарный */
  Amber = 'Amber',
  /** синий */
  Blue = 'Blue',
  /** коричневый */
  Brown = 'Brown',
  /** фиолетовый */
  Violet = 'Violet',
  /** серый */
  Gray = 'Gray',
}

/** Типы волос */
enum ETypesHair {
  /** Кудрявые/вьющиеся */
  Curly = 'Curly',
  /** Прямые */
  Straight = 'Straight',
  /** Волнистые */
  Wavy = 'Wavy',
  /** Курчавые */
  Kinky = 'Kinky',
}

/** Варианты группы крови */
enum EBloodGroups {
  /** означает первую с отрицательным резус-фактором */
  OMinus = 'O-',
  /** первая положительная */
  OPlus = 'O+',
  /** Вторая отрицательная */
  AMinus = 'A-',
  /** Вторая положительная */
  APlus = 'A+',
  /** третья отрицательная */
  BMinus = 'B-',
  /** третья положительная */
  BPlus = 'B+',
  /** четвёртая отрицательная */
  ABMinus = 'AB-',
  /** четвертая положительная */
  ABPlus = 'AB+',
}

/** Варианты половых признаков */
enum EGender {
  /** Мужской */
  Male = 'male',
  /** Женский */
  Female = 'Female',
}

/** Описание детализации пользователя */
interface IUserDetails {
  /** Идентификатор в системе */
  id: number;
  /** Имя */
  firstName: string;
  /** Фамилия */
  lastName: string;
  /** Девичья фамилия */
  maidenName: string;
  /** Возраст */
  age: number;
  /** Половой признак */
  gender: EGender;
  /** Электронный адрес почты */
  email: `${string}@${string}.${string}`;
  /** Телефон */
  phone: `+${number} ${number}-${number}-${number}`;
  /** Логин */
  username: string;
  /** Пароль */
  password: string;
  /** Дата рождения */
  birthDate: `${number}-${number}-${number}`;
  /** URL-адрес картинки */
  image: string;
  /** Резус фактор группы крови человека */
  bloodGroup: EBloodGroups;
  /** Рост */
  height: number;
  /** Вес */
  weight: number;
  /** Цвет глаз */
  eyeColor: EColors;
  hair: IHairDetails;
  /** IP-адресс  */
  ip: `${number}.${number}.${number}.${number}`;
  /** Адрес */
  address: IAddressDetails;
  /** Mac-адрес */
  macAddress: `${number}:${string}:${number}:${number}:${string}:${string}`;
  /** Университет */
  university: string;
  /** Банковские данные */
  bank: IBankDetails;
  /** Данные компании */
  company: ICompanyDetails;
  /** Идентификационный номер работодателя, EIN */
  ein: `${number}-${number}`;
  /** Номер социального страхования, SSN */
  ssn: '${number}-${number}-${number}';
  /** User-Agent */
  userAgent: string;
  /** Данные крипто */
  crypto: ICryptoDetails;
  role: ERole;
}

/** Список пользователей */
export type TUserList = IUserDetails[];

/** Результат запроса списка пользователей */
export interface ResultUsers {
  /** Список пользователей */
  users: TUserList;
  /** Всего пользователей */
  total: number;
  /** Пропущенные пользователи */
  skip: number;
  /** Лимит выдачи кол-ва пользователей в поле users */
  limit: number;
}

// --------------------------------------------------------

/** Результат запроса пользователей */
(async () => {
  try {
    const responseUsers = await axios.request<ResultUsers | unknown>({
      url: 'https://dummyjson.com/users',
      method: 'GET',
    });

    if (!responseUsers) {
      throw responseUsers;
    }

    console.log(responseUsers);
  } catch (e: unknown) {
    console.log('Ошибка при запросе пользователей:', e);
  }
})();
