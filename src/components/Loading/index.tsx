import * as Styled from './styles';

export const Loading = () => {
  return (
    <Styled.Container role="status" aria-label="Carregando...">
      <Styled.Spinner />
    </Styled.Container>
  );
};
