import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './User';
import { DnsRecord } from './DnsRecord';
import { DnsHealthCheck } from './DnsHealthCheck';

@Entity({ name: 'dns_zones' })
export class DnsZone {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  // Cheie straina -> users(id)
  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ManyToOne(() => User, (u) => u.zones, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'domain_name', type: 'varchar', length: 255, unique: true })
  domainName: string;

  @Column({ name: 'status', type: 'varchar', length: 30, default: 'active' })
  status: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // Relatie LAZY (tipul Promise<> + lazy: true): inregistrarile se incarca
  // abia cand se face `await zone.records` (o interogare separata).
  // Pot fi incarcate si EAGER, per interogare, cu find({ relations: { records: true } }).
  @OneToMany(() => DnsRecord, (r) => r.zone, { lazy: true })
  records: Promise<DnsRecord[]>;

  @OneToMany(() => DnsHealthCheck, (h) => h.zone)
  healthChecks: DnsHealthCheck[];
}
