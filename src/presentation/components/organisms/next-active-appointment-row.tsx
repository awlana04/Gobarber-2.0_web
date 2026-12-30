import { AppointmentStringDateAndHourType } from '@/infra/types/data-type';

import { Row } from '@/molecules/row';

type NextActiveAppointmentPropsType = {
  appointment: AppointmentStringDateAndHourType | undefined;
  isBarber: boolean;
};

export default function NextActiveAppointmentRow(
  props: NextActiveAppointmentPropsType
) {
  return (
    <div>
      {props.appointment && (
        <section>
          <h3
            data-type={props.isBarber === false}
            className='text-grey mb-5 text-xl data-[type=true]:mt-4 max-sm:mt-8 sm:mt-12'
          >
            {props.isBarber ? (
              <p>Atendimento a seguir</p>
            ) : (
              <p>Agendamento ativo</p>
            )}
          </h3>

          {props.isBarber ? (
            <Row.RowRoot
              data={props.appointment}
              size='extra-large'
              Render={Row.RowHourAndDate}
              dataType='user'
              date={props.appointment.date}
              hour={props.appointment.hour}
            />
          ) : (
            <Row.RowRoot
              data={props.appointment}
              size='extra-large'
              Render={Row.RowHourAndDate}
              dataType='barber'
              hour={props.appointment.hour}
            />
          )}
        </section>
      )}
    </div>
  );
}
