import {
  UserDataType,
  BarberDataType,
  AppointmentStringDateAndHourType,
} from '@/infra/types/data-type';

export type RowPropsType = {
  isModal?: boolean;
  textblack?: boolean;
  size: 'small' | 'medium' | 'large' | 'extra-large';
  data:
    | (UserDataType & BarberDataType)
    | UserDataType
    | BarberDataType
    | AppointmentStringDateAndHourType;
  dataType: 'user' | 'barber';
  date?: string | number | Date;
  hour?: string | number | Date;
};
