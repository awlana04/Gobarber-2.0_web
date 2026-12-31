import { ModalPropsType } from '@/presentation/types/modal-props-type';

type ModalTextPropsType = Pick<
  ModalPropsType,
  'setIsModalOpen' | 'deleteAppointment' | 'data'
>;

export default function ModalTextAndButton(props: ModalTextPropsType) {
  return (
    <div className='mt-28 flex scale-100 flex-row justify-center space-x-6 md:mt-36'>
      <button
        onClick={() => {
          props.deleteAppointment!();
          props.setIsModalOpen(false);
        }}
        className='hover:bg-red h-12 w-16 rounded-2xl text-sm hover:cursor-pointer md:h-14 md:w-20 md:text-lg'
      >
        Sim
      </button>
      <button
        className='h-12 w-16 rounded-2xl text-sm hover:cursor-pointer hover:bg-black md:h-14 md:w-20 md:text-lg'
        onClick={() => props.setIsModalOpen(false)}
      >
        Não
      </button>
    </div>
  );
}
