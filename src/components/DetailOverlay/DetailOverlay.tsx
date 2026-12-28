import { useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { usePokemonDetail } from '../../hooks/usePokemonDetail';
import {
  Overlay,
  Panel,
  CloseButton,
  Spinner,
  ErrorText,
  PokemonImage,
  PokemonName,
  InfoRow,
  BadgeRow,
  StatBarFill,
  StatBarTrack,
  StatName,
  StatRow,
  StatsList,
  StatValue,
  TypeBadge,
} from './DetailOverlay.style';
import type { Character } from '../../types';

const OverlayShell = ({
  onClose,
  children,
}: {
  onClose: () => void;
  children: React.ReactNode;
}) => (
  <Overlay>
    <Panel>
      <CloseButton onClick={onClose} aria-label="Закрыть">
        ✕
      </CloseButton>
      {children}
    </Panel>
  </Overlay>
);
const StatsBlock = ({ stats }: { stats: Character['stats'] }) => {
  if (!stats || stats.length === 0) return null;
  return (
    <StatsList>
      {stats.map((s) => (
        <StatRow key={s.name}>
          <StatName>{s.name}</StatName>
          <StatBarTrack>
            <StatBarFill $value={s.value} />
          </StatBarTrack>
          <StatValue>{s.value}</StatValue>
        </StatRow>
      ))}
    </StatsList>
  );
};

const DetailContent = ({ detail }: { detail: Character }) => (
  <>
    <PokemonImage
      src={detail.image}
      alt={detail.name}
      onError={(e) => {
        e.currentTarget.src = '/favicon.svg';
      }}
    />
    <PokemonName>{detail.name}</PokemonName>

    {detail.types && detail.types.length > 0 && (
      <BadgeRow>
        {detail.types.map((t) => (
          <TypeBadge key={t} $type={t}>
            {t}
          </TypeBadge>
        ))}
      </BadgeRow>
    )}

    <InfoRow>
      <strong>ID:</strong> {detail.id}
    </InfoRow>

    {detail.height !== undefined && (
      <InfoRow>
        <strong>Рост:</strong> {(detail.height / 10).toFixed(1)} м
      </InfoRow>
    )}
    {detail.weight !== undefined && (
      <InfoRow>
        <strong>Вес:</strong> {(detail.weight / 10).toFixed(1)} кг
      </InfoRow>
    )}

    {detail.abilities && detail.abilities.length > 0 && (
      <InfoRow>
        <strong>Способности:</strong> {detail.abilities.join(', ')}
      </InfoRow>
    )}

    {detail.stats && detail.stats.length > 0 && <StatsBlock stats={detail.stats} />}
  </>
);

export const DetailOverlay = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { detail, loading, error } = usePokemonDetail(id ?? null);

  const page = searchParams.get('page') ?? '1';
  const search = searchParams.get('search') ?? '';

  const close = () => {
    const q = new URLSearchParams();
    q.set('page', page);
    if (search) q.set('search', search);
    navigate(`/?${q.toString()}`);
  };

  if (loading)
    return (
      <OverlayShell onClose={close}>
        <Spinner />
      </OverlayShell>
    );
  if (error)
    return (
      <OverlayShell onClose={close}>
        <ErrorText>{error}</ErrorText>
      </OverlayShell>
    );
  if (!detail) return null;

  return (
    <OverlayShell onClose={close}>
      <DetailContent detail={detail} />
    </OverlayShell>
  );
};
