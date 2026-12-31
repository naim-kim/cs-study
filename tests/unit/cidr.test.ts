import { describe, it, expect } from 'vitest';
import { ipToInt, intToIp, blockSize, networkAddress, broadcastAddress, contains, awsUsable, subnetCount, maskString } from '../../src/lib/cidr';

describe('cidr', () => {
  it('round-trips addresses', () => {
    for (const ip of ['0.0.0.0', '10.0.0.1', '172.16.5.4', '192.168.255.255', '255.255.255.255']) expect(intToIp(ipToInt(ip))).toBe(ip);
  });
  it('block sizes match RFC 4632 table', () => {
    expect(blockSize(24)).toBe(256);
    expect(blockSize(16)).toBe(65536);
    expect(blockSize(28)).toBe(16);
    expect(blockSize(32)).toBe(1);
  });
  it('masks', () => {
    expect(maskString(24)).toBe('255.255.255.0');
    expect(maskString(20)).toBe('255.255.240.0');
    expect(maskString(0)).toBe('0.0.0.0');
  });
  it('network and broadcast', () => {
    expect(networkAddress('10.0.17.200', 20)).toBe('10.0.16.0');
    expect(broadcastAddress('10.0.17.200', 20)).toBe('10.0.31.255');
  });
  it('contains', () => {
    expect(contains('10.0.0.0/16', '10.0.255.1')).toBe(true);
    expect(contains('10.0.0.0/16', '10.1.0.1')).toBe(false);
    expect(contains('192.168.1.0/26', '192.168.1.64')).toBe(false);
  });
  it('AWS usable and subnet counts', () => {
    expect(awsUsable(24)).toBe(251);
    expect(awsUsable(28)).toBe(11);
    expect(subnetCount(16, 24)).toBe(256);
    expect(subnetCount(24, 16)).toBe(0);
  });
});
