import { useMemo } from 'react';
import {
  isPast,
  isAfter,
  parseISO,
  format,
  compareAsc,
  isToday,
  isTomorrow,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { AppointmentDataType } from '@/infra/types/data-type';

type UseAppointmentsByPeriodsOfTheDayPropsType = {
  appointments: AppointmentDataType[];
};

const useHandleAppointmentsByPeriodsOfTheDay = (
  props: UseAppointmentsByPeriodsOfTheDayPropsType
) => {
  let nextAppointmentDateId = '';

  const availableAppointments = props.appointments.filter((appointment) => {
    return !isPast(appointment.date);
  });
  const appointmentDate = availableAppointments
    .filter(
      (appointment) =>
        isAfter(parseISO(String(appointment.date)), new Date()) &&
        appointment.id !== nextAppointmentDateId
    )
    .sort((a, b) =>
      compareAsc(parseISO(String(a.date)), parseISO(String(b.date)))
    );

  const nextAppointment = useMemo(() => {
    const nextAppointmentDate = availableAppointments.find(
      (appointment) => isToday(appointment.date) || isTomorrow(appointment.date)
    );

    if (nextAppointmentDate !== undefined) {
      nextAppointmentDateId = nextAppointmentDate.id;

      return {
        ...nextAppointmentDate,
        date: format(nextAppointmentDate.date, 'dd/MM/yy'),
        hour: format(nextAppointmentDate.date, 'HH:mm'),
      };
    }
  }, [availableAppointments]);

  const filterMorningAppointments = useMemo(() => {
    return appointmentDate
      .filter(
        (appointment) => parseISO(String(appointment.date)).getHours() < 12
      )
      .map((appointment) => {
        return { ...appointment, date: format(appointment.date, 'HH:mm') };
      });
  }, [availableAppointments]);

  const filterAfternoonAppointments = useMemo(() => {
    return appointmentDate
      .filter(
        (appointment) =>
          parseISO(String(appointment.date)).getHours() >= 12 &&
          parseISO(String(appointment.date)).getHours() < 18
      )
      .map((appointment) => {
        return { ...appointment, date: format(appointment.date, 'HH:mm') };
      });
  }, [availableAppointments]);

  const filterEveningAppointments = useMemo(() => {
    return appointmentDate
      .filter(
        (appointment) =>
          parseISO(String(appointment.date)).getHours() >= 18 &&
          parseISO(String(appointment.date)).getHours() <= 20
      )
      .map((appointment) => {
        return { ...appointment, date: format(appointment.date, 'HH:mm') };
      });
  }, [availableAppointments]);

  const nextMorningAppointments = useMemo(() => {
    return filterMorningAppointments.filter(
      (appointment) => isToday(appointment.date) || isTomorrow(appointment.date)
    );
  }, [availableAppointments]);

  const nextAfternoonAppointments = useMemo(() => {
    return filterAfternoonAppointments.filter(
      (appointment) => isToday(appointment.date) || isTomorrow(appointment.date)
    );
  }, [availableAppointments]);

  const nextEveningAppointments = useMemo(() => {
    return filterEveningAppointments.filter(
      (appointment) => isToday(appointment.date) || isTomorrow(appointment.date)
    );
  }, [availableAppointments]);

  const appointmentsByDate = useMemo(() => {
    const byDate: Record<string, typeof props.appointments> = {};

    appointmentDate
      .filter(
        (appointment) =>
          !isToday(appointment.date) && !isTomorrow(appointment.date)
      )
      .forEach((appointment) => {
        const isoDate = format(
          parseISO(String(appointment.date)),
          'yyyy-MM-dd',
          { locale: ptBR }
        );

        if (!byDate[isoDate]) {
          byDate[isoDate] = [];
        }

        byDate[isoDate].push(appointment);
      });

    const orderDate = Object.keys(byDate).sort((a, b) => {
      return compareAsc(parseISO(a), parseISO(b));
    });

    return orderDate
      .map((date) => {
        return {
          date: format(parseISO(date), "d 'de' MMMM 'de' yyyy", {
            locale: ptBR,
          }),
          appointments: byDate[date].map((appointment) => ({
            ...appointment,
            date: format(appointment.date, 'HH:mm'),
          })),
        };
      })
      .slice(0, 2);
  }, [availableAppointments]);

  return {
    nextAppointment,
    filterMorningAppointments,
    filterAfternoonAppointments,
    filterEveningAppointments,
    nextMorningAppointments,
    nextAfternoonAppointments,
    nextEveningAppointments,
    appointmentsByDate,
  };
};

export default useHandleAppointmentsByPeriodsOfTheDay;
