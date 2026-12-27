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

      return nextAppointmentDate;
    }
  }, [availableAppointments]);

  const nextMorningAppointments = useMemo(() => {
    return appointmentDate.filter(
      (appointment) =>
        isToday(appointment.date) ||
        (isTomorrow(appointment.date) &&
          parseISO(String(appointment.date)).getHours() < 12)
    );
  }, [availableAppointments]);

  const nextAfternoonAppointments = useMemo(() => {
    return appointmentDate.filter(
      (appointment) =>
        isToday(appointment.date) ||
        (isTomorrow(appointment.date) &&
          parseISO(String(appointment.date)).getHours() >= 12 &&
          parseISO(String(appointment.date)).getHours() < 18)
    );
  }, [availableAppointments]);

  const nextEveningAppointments = useMemo(() => {
    return appointmentDate.filter(
      (appointment) =>
        isToday(appointment.date) ||
        (isTomorrow(appointment.date) &&
          parseISO(String(appointment.date)).getHours() >= 18 &&
          parseISO(String(appointment.date)).getHours() <= 20)
    );
  }, [availableAppointments]);

  const filterMorningAppointments = useMemo(() => {
    return appointmentDate.filter(
      (appointment) => parseISO(String(appointment.date)).getHours() < 12
    );
  }, [availableAppointments]);

  const filterAfternoonAppointments = useMemo(() => {
    return appointmentDate.filter(
      (appointment) =>
        parseISO(String(appointment.date)).getHours() >= 12 &&
        parseISO(String(appointment.date)).getHours() < 18
    );
  }, [availableAppointments]);

  const filterEveningAppointments = useMemo(() => {
    return appointmentDate.filter(
      (appointment) =>
        parseISO(String(appointment.date)).getHours() >= 18 &&
        parseISO(String(appointment.date)).getHours() <= 20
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
          date: format(parseISO(date), "d 'de' MMMM 'de' yyyy"),
          appointments: byDate[date],
        };
      })
      .slice(0, 2);
  }, [availableAppointments]);

  return {
    nextAppointment,
    nextMorningAppointments,
    nextAfternoonAppointments,
    nextEveningAppointments,
    filterMorningAppointments,
    filterAfternoonAppointments,
    filterEveningAppointments,
    appointmentsByDate,
  };
};

export default useHandleAppointmentsByPeriodsOfTheDay;
