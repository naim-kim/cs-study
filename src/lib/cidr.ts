// IPv4 / CIDR arithmetic for the subnet game (RFC 4632 prefix notation).

export function ipToInt(ip: string): number {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => !Number.isInteger(p) || p < 0 || p > 255)) throw new Error(`bad IPv4: ${ip}`);
  return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}

export function intToIp(n: number): string {
  return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

export function maskInt(prefix: number): number {
  return prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
}

export function maskString(prefix: number): string {
  return intToIp(maskInt(prefix));
}

/** Number of addresses in a /prefix block: 2^(32 − prefix). */
export function blockSize(prefix: number): number {
  return 2 ** (32 - prefix);
}

export function networkAddress(ip: string, prefix: number): string {
  return intToIp((ipToInt(ip) & maskInt(prefix)) >>> 0);
}

export function broadcastAddress(ip: string, prefix: number): string {
  return intToIp(((ipToInt(ip) & maskInt(prefix)) | (~maskInt(prefix) >>> 0)) >>> 0);
}

export function contains(cidr: string, ip: string): boolean {
  const [net, p] = cidr.split('/');
  const prefix = Number(p);
  return ((ipToInt(ip) & maskInt(prefix)) >>> 0) === ((ipToInt(net) & maskInt(prefix)) >>> 0);
}

/** AWS reserves 5 addresses in every VPC subnet (first four and the last). */
export const AWS_RESERVED_PER_SUBNET = 5;
export function awsUsable(prefix: number): number {
  return blockSize(prefix) - AWS_RESERVED_PER_SUBNET;
}

/** How many /small subnets fit in a /big block. */
export function subnetCount(big: number, small: number): number {
  return small < big ? 0 : 2 ** (small - big);
}
