import { HeaderPropsType } from '@/presentation/types/header-props-type';
import { AppointmentDataType } from '@/infra/types/data-type';

import useHandleAppointmentsByPeriodsOfTheDay from '@/hooks/use-handle-appointments-by-periods-of-the-day';
import useHandleIsModalOpen from '@/hooks/use-handle-is-modal-open';
import useHandleSeeMore from '@/hooks/use-handle-see-more';

import BarberDashboardScreen from '@/screens/barber-dashboard-screen';

type BarberDashboardPagePropsType = HeaderPropsType & {
  appointments: AppointmentDataType[];
  setAppointmentIDToDelete(id: string): void;
  deleteAppointment(): void;
};

export default function BarberDashboardPage(
  props: BarberDashboardPagePropsType
) {
  const {
    nextAppointment,
    nextMorningAppointments,
    nextAfternoonAppointments,
    nextEveningAppointments,
    appointmentsByDate,
  } = useHandleAppointmentsByPeriodsOfTheDay({
    appointments: props.appointments,
  });
  const { isModalOpen, setIsModalOpen } = useHandleIsModalOpen();
  const { seeMore, setSeeMore } = useHandleSeeMore();

  return (
    <BarberDashboardScreen
      isModalOpen={isModalOpen}
      setIsModalOpen={setIsModalOpen}
      nextAppointment={nextAppointment}
      morningAppointments={nextMorningAppointments}
      afternoonAppointments={nextAfternoonAppointments}
      eveningAppointments={nextEveningAppointments}
      appointmentsByDate={appointmentsByDate}
      seeMore={seeMore}
      setSeeMore={setSeeMore}
      {...props}
    />
  );
}
