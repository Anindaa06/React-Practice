import React from 'react';
import styled from 'styled-components';

const StyledWrapper = styled.div`
  width: 100%;
  height: 100vh;

  .matrix-container {
    width: 100%;
    height: 100%;
    background-color: #0d0d1a;
    overflow: hidden;
  }

  .matrix-grid {
  width: 100%;
  height: 100%;

  background: linear-gradient(#262645 1px, transparent 1px),
    linear-gradient(90deg, #262645 1px, transparent 1px),
    repeating-linear-gradient(
      45deg,
      rgba(0, 255, 170, 0.05) 0px 1px,
      transparent 1px 12px
    ),
    repeating-linear-gradient(
      -45deg,
      rgba(0, 255, 170, 0.05) 0px 1px,
      transparent 1px 12px
    ),
    radial-gradient(circle at center, #0a0a1a 0%, #000 100%);

  background-size:
    28px 28px,
    28px 28px,
    50px 50px,
    50px 50px,
    cover;
}
    border: 1px solid rgba(0, 255, 170, 0.1);

box-shadow:
  inset 0 0 40px rgba(0, 255, 170, 0.1),
  0 0 60px rgba(0, 255, 170, 0.15);

position: relative;
`;

function Pattern() {
  return (
    <StyledWrapper>
      <div className="matrix-container">
        <div className="matrix-grid" />
      </div>
    </StyledWrapper>
  );
}

export default Pattern;