import Image from 'next/image';

type AvatarImageType = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string | undefined;
  size: 'small' | 'medium' | 'large' | 'extra-large';
};

export default function AvatarImage({ src, size }: AvatarImageType) {
  return (
    <>
      {src ? (
        <Image
          data-size={size}
          className='rounded-full max-sm:h-16 max-sm:w-16 sm:h-24 sm:w-24 sm:data-[size=small]:h-16 sm:data-[size=small]:w-16 lg:data-[size=medium]:h-20 lg:data-[size=medium]:w-20 xl:data-[size=extra-large]:h-44 xl:data-[size=extra-large]:w-44'
          src={`${process.env.NEXT_PUBLIC_BACKEND_URI}/files/${src}`}
          alt={'User avatar'}
          width={0}
          height={0}
        />
      ) : (
        <div
          data-size={size}
          className='bg-grey rounded-full data-[size=extra-large]:h-32 data-[size=extra-large]:w-32 max-sm:h-16 max-sm:w-16 sm:h-24 sm:w-24 sm:data-[size=extra-large]:h-44 sm:data-[size=extra-large]:w-44 sm:data-[size=medium]:h-20 sm:data-[size=medium]:w-20 sm:data-[size=small]:h-16 sm:data-[size=small]:w-16'
        />
      )}
    </>
  );
}
