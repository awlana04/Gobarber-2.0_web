import { format, parseISO } from 'date-fns';
import { FiCalendar } from 'react-icons/fi';

import { ModalPropsType } from '@/presentation/types/modal-props-type';
import { AppointmentDataType } from '@/infra/types/data-type';

import TextWithIcon from '@/atoms/text-with-icon';

import { Row } from '@/molecules/row';

type ModalCorePropsType = Pick<Partial<ModalPropsType>, 'setIsModalOpen'>;

type AppointmentsByPeriodOfDayRowPropsType = ModalCorePropsType & {
  appointments: AppointmentDataType[];
  period?: 'morning' | 'afternoon' | 'evening';
  dateText?: boolean;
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
        <section className='my-4 mt-12'>
          <h6 className='text-grey text-xl'>
            {(props.period && props.period === 'morning' && 'Manhã') ||
              (props.period === 'afternoon' && 'Tarde') ||
              (props.period === 'evening' && 'Noite')}
            {props.dateText &&
              props.appointments.map((appointment) => `${appointment.date}`)}
          </h6>
          <div
            data-color={
              props.rowDirection === 'left' || props.rowDirection === undefined
            }
            className='data-[color=true]:bg-button-text bg-grey my-4 h-0.5 w-3xl rounded-full'
          />

          {props.appointments.map((appointment, index) => (
            <div
              key={index}
              className='my-4 flex w-3xl flex-row place-content-between'
              onClick={() => {
                {
                  if (props.setAppointmentIDToDelete) {
                    props.setAppointmentIDToDelete!(appointment.id);
                    props.setIsModalOpen!(true);
                  }
                }
              }}
            >
              {!props.rowDirection || props.rowDirection === 'left' ? (
                <div className='flex w-3xl flex-row justify-between'>
                  <TextWithIcon
                    icon={FiCalendar}
                    color='orange-grey'
                    text={format(parseISO(String(appointment.date)), 'HH:mm')}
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
