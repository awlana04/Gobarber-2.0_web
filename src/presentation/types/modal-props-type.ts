import {
  UserDataType,
  BarberDataType,
  AppointmentDataType,
} from '@/infra/types/data-type';

export type ModalPropsType = {
  dataType: 'user' | 'barber';
  data?:
    | UserDataType[]
    | BarberDataType[]
    | AppointmentDataType[]
    | UserDataType
    | BarberDataType
    | AppointmentDataType;
  headerText: string;
  isModalOpen: boolean;
  setIsModalOpen(value: boolean): void;
  deleteAppointment?(): void;
};

export type ModalIsAndSetModalPropsType = Pick<
  ModalPropsType,
  'isModalOpen' | 'setIsModalOpen'
>;
