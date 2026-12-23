import { Meta, Story } from '@storybook/react/types-6-0';
import { BaseTemplate, BaseTemplateProps } from '.';

import mock from './mock';

export default {
  title: 'BaseTemplate',
  component: BaseTemplate,
  args: mock,
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: '',
    },
    nextRouter: {
      pathname: '/',
      query: { q: '' },
    },
  },
} as Meta<BaseTemplateProps>;

export const Template: Story<BaseTemplateProps> = (args) => {
  return <BaseTemplate {...args} />;
};
