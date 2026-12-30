import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type TodayTitlePropsType = {
  title: string;
};

export default function TodayTitle(props: TodayTitlePropsType) {
  const selectedDateAsText = format(new Date(), "'Dia' dd 'de' MMMM", {
    locale: ptBR,
  });

  const selectedWeekDay = format(new Date(), 'cccc', {
    locale: ptBR,
  });

  return (
    <div>
      <h1 className='font-bold max-sm:text-2xl sm:text-4xl'>{props.title}</h1>
      <p className='text-orange mb-2 max-sm:mt-3 sm:mt-4 sm:text-xl'>
        Hoje | {selectedDateAsText} | {selectedWeekDay}
      </p>
    </div>
  );
}
