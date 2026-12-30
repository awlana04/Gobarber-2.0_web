import { RowPropsType } from '@/presentation/types/row-props-type';

import AvatarImage from '@/atoms/avatar-image';

type RowRootType<T extends RowPropsType> = T & {
  Render?: React.ComponentType<T>;
};

export default function RowRoot({
  Render,
  ...props
}: RowRootType<RowPropsType>) {
  return (
    <div
      data-size={props.size}
      data-textblack={props.textblack}
      className='bg-button-text group data-[textblack=true]:bg-orange flex cursor-pointer flex-row rounded-2xl data-[size=extra-large]:hover:bg-black data-[size=large]:hover:bg-black data-[size=medium]:hover:bg-black max-sm:w-80 sm:w-md sm:data-[size=extra-large]:w-2xl sm:data-[size=medium]:h-24 lg:data-[size=extra-large]:w-3xl lg:data-[size=large]:w-3xl lg:data-[size=medium]:w-xl'
    >
      {props.size !== 'small' && (
        <div
          data-size={props.size}
          className='bg-orange visible w-1 self-center rounded-tr-2xl rounded-br-2xl data-[size=large]:invisible data-[size=large]:group-hover:visible data-[size=medium]:invisible data-[size=medium]:group-hover:visible data-[size=small]:invisible max-sm:h-14 sm:h-16 sm:data-[size=medium]:h-14 xl:data-[size=extra-large]:h-20'
        />
      )}

      <div className='flex w-full flex-row place-content-between items-center justify-between max-sm:p-2 sm:px-2 sm:py-2 md:w-3xl md:p-4'>
        <div
          data-size={props.size}
          data-notlarge={props.size !== 'extra-large'}
          className='flex flex-row items-center data-[size=small]:p-0 data-[size=small]:py-4 max-sm:space-x-2 sm:space-x-4 sm:data-[notlarge=true]:py-6'
        >
          {props.isModal === true ||
          props.size === 'medium' ||
          props.size === 'large' ? (
            <AvatarImage
              src={
                'user' in props.data
                  ? props.data.user.avatar
                  : props.data.avatar
              }
              size='small'
            />
          ) : (
            <AvatarImage
              src={
                'user' in props.data
                  ? props.data.user.avatar
                  : props.data.avatar
              }
              size={props.size === 'small' ? 'small' : 'medium'}
            />
          )}

          <h5
            data-modal={props.isModal}
            data-textblack={props.textblack}
            data-size={props.size}
            className='data-[textblack=true]:text-background truncate data-[modal=true]:left-32 data-[modal=true]:w-96 data-[size=small]:absolute data-[size=small]:left-28 data-[size=small]:w-44 max-sm:text-lg xl:data-[size=extra-large]:text-xl xl:data-[size=extra-large]:font-semibold'
          >
            {'user' in props.data ? props.data.user.name : props.data.name}
          </h5>
        </div>

        {Render && <Render {...props} />}
      </div>
    </div>
  );
}
