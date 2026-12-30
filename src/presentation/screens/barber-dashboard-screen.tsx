import Link from 'next/link';

import { HeaderPropsType } from '@/presentation/types/header-props-type';
import { ModalIsAndSetModalPropsType } from '@/presentation/types/modal-props-type';
import {
  AppointmentDataType,
  AppointmentStringDateAndHourType,
} from '@/infra/types/data-type';

import DashboardTemplate from '@/templates/dashboard-template';

import TodayTitle from '@/atoms/today-title';
import Button from '@/atoms/button';

import NextActiveAppointmentRow from '@/components/organisms/next-active-appointment-row';
import AppointmentsByPeriodOfDayRow from '@/components/organisms/appointments-by-period-of-day-row';
import { Modal } from '@/components/organisms/modal';

type BarberDashboardScreenType = HeaderPropsType &
  ModalIsAndSetModalPropsType & {
    appointments: AppointmentDataType[];
    nextAppointment: AppointmentStringDateAndHourType | undefined;
    morningAppointments: AppointmentStringDateAndHourType[];
    afternoonAppointments: AppointmentStringDateAndHourType[];
    eveningAppointments: AppointmentStringDateAndHourType[];
    appointmentsByDate: Array<{
      date: string;
      appointments: AppointmentStringDateAndHourType[];
    }>;
    seeMore: boolean;
    setSeeMore(value: boolean): void;
    setAppointmentIDToDelete(id: string): void;
    deleteAppointment(): void;
  };

export default function BarberDashboardScreen(
  props: BarberDashboardScreenType
) {
  return (
    <DashboardTemplate {...props} headerType='dashboard'>
      <div
        data-modal={props.isModalOpen}
        className='flex flex-col content-center justify-center place-self-center data-[modal=true]:opacity-30 max-sm:my-4 max-sm:w-full max-sm:items-center sm:mx-auto sm:my-12 sm:w-2xl lg:my-20 lg:w-3xl'
      >
        <section>
          <TodayTitle title='Horários agendados' />

          <Link
            href='./calendar'
            className='text-orange text-base hover:underline'
          >
            Ver calendário
          </Link>
        </section>

        <div className='flex flex-col justify-center max-sm:items-center'>
          <NextActiveAppointmentRow
            key={props.nextAppointment && props.nextAppointment.id}
            appointment={props.nextAppointment}
            isBarber={true}
          />

          {props.morningAppointments && (
            <AppointmentsByPeriodOfDayRow
              appointments={props.morningAppointments}
              period='morning'
              deleteAppointment={props.deleteAppointment}
              setAppointmentIDToDelete={props.setAppointmentIDToDelete}
              setIsModalOpen={props.setIsModalOpen}
            />
          )}

          {props.afternoonAppointments && (
            <AppointmentsByPeriodOfDayRow
              appointments={props.afternoonAppointments}
              period='afternoon'
              deleteAppointment={props.deleteAppointment}
              setAppointmentIDToDelete={props.setAppointmentIDToDelete}
              setIsModalOpen={props.setIsModalOpen}
            />
          )}

          {props.eveningAppointments && (
            <AppointmentsByPeriodOfDayRow
              appointments={props.eveningAppointments}
              period='evening'
              deleteAppointment={props.deleteAppointment}
              setAppointmentIDToDelete={props.setAppointmentIDToDelete}
              setIsModalOpen={props.setIsModalOpen}
            />
          )}

          <Button
            type='button'
            size='small'
            onClick={() => props.setSeeMore(true)}
          >
            Ver mais
          </Button>

          {props.appointmentsByDate &&
            props.seeMore &&
            props.appointmentsByDate.map(({ appointments, date }, index) => (
              <AppointmentsByPeriodOfDayRow
                key={index}
                appointments={appointments}
                deleteAppointment={props.deleteAppointment}
                setAppointmentIDToDelete={props.setAppointmentIDToDelete}
                setIsModalOpen={props.setIsModalOpen}
                dateText={`${date}`}
              />
            ))}
        </div>
      </div>

      <Modal.ModalRoot
        key={props.user.id}
        data={props.appointments}
        dataType='user'
        headerText='Cancelar agendamento?'
        isModalOpen={props.isModalOpen}
        setIsModalOpen={props.setIsModalOpen}
        Render={Modal.ModalTextAndButton}
        deleteAppointment={props.deleteAppointment}
      />
    </DashboardTemplate>
  );
}
