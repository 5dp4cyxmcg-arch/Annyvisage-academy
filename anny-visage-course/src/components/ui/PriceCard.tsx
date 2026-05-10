import { GlassCard } from './GlassCard';
import { Button } from './Button';
import { Badge } from './Badge';

export const PriceCard = ({ plan, price, items, popular }: { plan: string; price: string; items: string[]; popular?: boolean }) => (
  <GlassCard className={popular ? 'border-mutedGold shadow-glow' : ''}>
    {popular && <Badge text="Самый популярный" />}
    <h3 className="mt-3 text-2xl font-semibold">{plan}</h3>
    <p className="mt-2 text-3xl font-bold">{price}</p>
    <ul className="mt-4 space-y-2 text-sm">{items.map((item) => <li key={item}>• {item}</li>)}</ul>
    <Button className="mt-5 w-full">Выбрать {plan}</Button>
  </GlassCard>
);
