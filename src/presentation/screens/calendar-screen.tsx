'use client';

import { format, isSameDay } from 'date-fns';

import { HeaderPropsType } from '@/presentation/types/header-props-type';
import { ModalIsAndSetModalPropsType } from '@/presentation/types/modal-props-type';
import { CalendarPropsType } from '@/presentation/types/calendar-props-type';
import { AppointmentStringDateAndHourType } from '@/infra/types/data-type';

import DashboardTemplate from '@/templates/dashboard-template';

import TodayTitle from '@/atoms/today-title';
import Calendar from '@/atoms/calendar';

import { Modal } from '@/components/organisms/modal';
import AppointmentsByPeriodOfDayRow from '@/components/organisms/appointments-by-period-of-day-row';

type CalendarType = Required<Omit<CalendarPropsType, 'handleDayClick'>>;

type CalendarScreenPropsType = HeaderPropsType &
  CalendarType &
  ModalIsAndSetModalPropsType & {
    morningAppointments: AppointmentStringDateAndHourType[];
    afternoonAppointments: AppointmentStringDateAndHourType[];
    eveningAppointments: AppointmentStringDateAndHourType[];
  };

export default function CalendarScreen(props: CalendarScreenPropsType) {
  const handleDayClick = (day: Date | undefined) => {
    props.setSelectedDate!(day);
    props.setIsModalOpen(true);
  };

  return (
    <DashboardTemplate
      {...props}
      headerType='dashboard'
      modalOpen={props.isModalOpen}
    >
      <div
        data-modal={props.isModalOpen}
        className='mb-12 data-[modal=true]:opacity-10'
      >
        <section className='mt-4 mb-4 flex flex-col items-center justify-center sm:mt-20'>
          <TodayTitle title='Agendamentos por data' />
        </section>

        <Calendar
          appointments={props.appointments}
          selectedDate={props.selectedDate}
          setSelectedDate={props.setSelectedDate}
          handleDayClick={handleDayClick}
          barber={props.barber}
        />
      </div>

      <Modal.ModalRoot
        dataType='user'
        headerText={`Agendamentos ${props.selectedDate && format(props.selectedDate, 'dd/MM/y')}`}
        isModalOpen={props.isModalOpen}
        setIsModalOpen={props.setIsModalOpen}
        data={props.appointments.filter((appointment) =>
          isSameDay(appointment.date, props.selectedDate!)
        )}
      >
        <section className='mx-2 mt-24 flex flex-col lg:mx-12 lg:mt-12'>
          <AppointmentsByPeriodOfDayRow
            appointments={props.morningAppointments}
            period='morning'
            rowDirection='right'
          />

          <AppointmentsByPeriodOfDayRow
            appointments={props.afternoonAppointments}
            period='afternoon'
            rowDirection='right'
          />

          <AppointmentsByPeriodOfDayRow
            appointments={props.eveningAppointments}
            period='evening'
            rowDirection='right'
          />
        </section>
      </Modal.ModalRoot>
    </DashboardTemplate>
  );
}
