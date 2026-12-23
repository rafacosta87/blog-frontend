import { Meta, Story } from '@storybook/react/types-6-0';
import { Loading } from '.';

export default {
  title: 'Loading',
  component: Loading,
  parameters: {
    layout: 'fullscreen',
  },
} as Meta;

export const Template: Story = () => {
  return <Loading />;
};
