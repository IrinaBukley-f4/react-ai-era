import React from 'react';
import {
  CardWrapper,
  SkeletonTitle,
  SkeletonTemp,
  SkeletonBlock,
} from './CurrentWeatherCard.styles';

const CurrentWeatherSkeleton: React.FC = () => (
  <CardWrapper aria-busy="true" aria-label="Загрузка погоды">
    <SkeletonTitle />
    <SkeletonTemp />
    <SkeletonBlock />
  </CardWrapper>
);

export default CurrentWeatherSkeleton;
