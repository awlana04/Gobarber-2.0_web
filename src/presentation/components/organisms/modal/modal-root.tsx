import { FiX } from 'react-icons/fi';

import { ModalPropsType } from '@/presentation/types/modal-props-type';

type ModalRootPropsType<T extends ModalPropsType> = T & {
  Render?: React.ComponentType<T>;
  children?: React.ReactNode;
};

export default function ModalRoot({
  Render,
  children,
  ...props
}: ModalRootPropsType<ModalPropsType>) {
  return (
    <>
      {props.isModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center'>
          <div
            data-user={props.dataType === 'user'}
            className='bg-button-text relative flex h-[90%] w-[90%] flex-col overflow-auto rounded-2xl pb-6 data-[user=false]:h-[748] sm:h-[85%] sm:w-[85%] md:w-2xl lg:w-[864]'
          >
            <div className='absolute top-0 left-0 h-full w-full p-8 px-12'>
              <div className='mb-6 flex flex-row place-content-between items-center'>
                <h2 className='text-orange text-xl md:text-3xl'>
                  {props.headerText}
                </h2>

                <FiX
                  onClick={() => props.setIsModalOpen(false)}
                  className='text-input-text text-2xl hover:cursor-pointer hover:text-white'
                />
              </div>
            </div>

            <div className='flex-1'>
              {children ? children : Render && <Render {...(props as any)} />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
