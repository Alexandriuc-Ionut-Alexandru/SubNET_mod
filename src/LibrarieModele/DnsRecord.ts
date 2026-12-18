import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { DnsZone } from './DnsZone';

@Entity({ name: 'dns_records' })
export class DnsRecord {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  // Cheie straina -> dns_zones(id); cheia primara a DnsZone este folosita aici
  @Column({ name: 'zone_id', type: 'int' })
  zoneId: number;

  @ManyToOne(() => DnsZone, (z) => z.records, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'zone_id' })
  zone: DnsZone;

  @Column({ name: 'record_type', type: 'varchar', length: 16 })
  recordType: string;

  @Column({ name: 'host_name', type: 'varchar', length: 255 })
  hostName: string;

  @Column({ name: 'record_value', type: 'varchar', length: 255 })
  recordValue: string;

  @Column({ name: 'ttl', type: 'int', default: 3600 })
  ttl: number;

  @Column({ name: 'priority', type: 'int', default: 10 })
  priority: number;
}
