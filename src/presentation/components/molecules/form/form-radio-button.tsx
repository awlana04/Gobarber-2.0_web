import { RadioButtonPropsType } from '@/presentation/types/radio-button-props-type';

import Label from '@/atoms/label';

import translate from '@/shared/utils/translate';

export default function FormRadioButton(props: RadioButtonPropsType) {
  return (
    <div className='my-2 mt-6 flex items-center justify-center p-4'>
      <div className='relative mr-24 max-lg:mr-10 max-md:mr-5 max-sm:my-4 max-sm:mr-2'>
        <input
          type='radio'
          id='radioButtonYes'
          name='isBarber'
          checked={props.isBarberSelected === true}
          onChange={() => props.setIsBarberSelected(true)}
          className='peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0'
        />

        <Label htmlFor='radioButtonYes'>
          {props.isBarber ? translate('Yes') : translate('Client')}
        </Label>
      </div>

      <div className='relative'>
        <input
          type='radio'
          id='radioButtonNo'
          name='isBarber'
          checked={props.isBarberSelected === false}
          onChange={() => props.setIsBarberSelected(false)}
          className='peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0'
        />

        <Label htmlFor='radioButtonNo'>
          {props.isBarber ? translate('No') : translate('Barber')}
        </Label>
      </div>
    </div>
  );
}
