import { FiCalendar } from 'react-icons/fi';

import { ModalPropsType } from '@/presentation/types/modal-props-type';
import { AppointmentStringDateAndHourType } from '@/infra/types/data-type';

import TextWithIcon from '@/atoms/text-with-icon';

import { Row } from '@/molecules/row';

type ModalCorePropsType = Pick<Partial<ModalPropsType>, 'setIsModalOpen'>;

type AppointmentsByPeriodOfDayRowPropsType = ModalCorePropsType & {
  appointments: AppointmentStringDateAndHourType[];
  period?: 'morning' | 'afternoon' | 'evening';
  dateText?: string;
  rowDirection?: 'left' | 'right';
  setAppointmentIDToDelete?(id: string): void;
  deleteAppointment?(): void;
};

export default function AppointmentsByPeriodOfDayRow(
  props: AppointmentsByPeriodOfDayRowPropsType
) {
  return (
    <div>
      {props.appointments.length >= 1 && (
        <section className='my-4 mt-12 max-sm:mb-10'>
          <h6 className='text-grey text-xl'>
            {(props.period && props.period === 'morning' && 'Manhã') ||
              (props.period === 'afternoon' && 'Tarde') ||
              (props.period === 'evening' && 'Noite')}
            {props.dateText && props.dateText}
          </h6>
          <div
            data-color={
              props.rowDirection === 'left' || props.rowDirection === undefined
            }
            className='data-[color=true]:bg-button-text bg-grey my-4 h-0.5 rounded-full max-sm:w-full sm:w-3xl'
          />

          {props.appointments.map((appointment, index) => (
            <div
              key={index}
              className='my-4 flex flex-row place-content-between max-sm:w-full sm:w-3xl'
              onClick={() => {
                {
                  if (props.setAppointmentIDToDelete) {
                    props.setAppointmentIDToDelete!(appointment.id);
                    props.setIsModalOpen!(true);
                  }
                }
              }}
            >
              {props.rowDirection === 'left' ? (
                <div className='flex flex-row justify-between max-sm:w-full sm:w-3xl'>
                  <TextWithIcon
                    icon={FiCalendar}
                    color='orange-grey'
                    text={`${appointment.date}`}
                  />
                  <Row.RowRoot
                    data={appointment.user}
                    dataType='user'
                    size='medium'
                  />
                </div>
              ) : (
                <Row.RowRoot
                  data={appointment.user}
                  dataType='user'
                  size='medium'
                  Render={Row.RowHourAndDate}
                  hour={appointment.date}
                />
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
