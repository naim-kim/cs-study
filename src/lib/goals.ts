export const GOALS = ['saa', 'jcg', 'sqld', 'interview', 'coding'] as const;
export type Goal = (typeof GOALS)[number];

export const GOAL_INFO: Record<Goal, { ko: string; short: string; en: string }> = {
  saa: { ko: 'AWS SAA', short: 'SAA', en: 'AWS Certified Solutions Architect – Associate (SAA-C03)' },
  jcg: { ko: '정보처리기사', short: '정처기', en: 'Engineer Information Processing' },
  sqld: { ko: 'SQLD', short: 'SQLD', en: 'SQL Developer' },
  interview: { ko: '면접 CS', short: '면접', en: 'Interview CS' },
  coding: { ko: '코딩 개념', short: '코딩', en: 'Coding concepts' },
};

export const MODULES: Record<string, { ko: string; order: number }> = {
  'primer': { ko: '입문 프라이머', order: 0 },
  'aws-foundations': { ko: 'AWS 기초', order: 1 },
  'aws-iam': { ko: 'AWS IAM · CLI', order: 2 },
  'sec-fundamentals': { ko: '보안 기초', order: 3 },
  'aws-ec2': { ko: 'AWS EC2', order: 4 },
  'os': { ko: '운영체제', order: 5 },
  'net': { ko: '네트워크', order: 6 },
  'aws-ec2-storage': { ko: 'EC2 스토리지', order: 7 },
  'web': { ko: '웹', order: 8 },
  'aws-ha': { ko: '고가용성·확장성 (ELB·ASG)', order: 9 },
  'aws-db': { ko: 'AWS 데이터베이스', order: 10 },
  'db-internals': { ko: 'DB 내부 동작', order: 11 },
  'aws-dns': { ko: 'Route 53 · DNS', order: 12 },
  'aws-arch': { ko: '솔루션 아키텍처', order: 13 },
  'aws-s3': { ko: 'Amazon S3', order: 14 },
  'aws-edge': { ko: 'CloudFront · Global Accelerator', order: 15 },
  'aws-storage': { ko: '스토리지 확장', order: 16 },
  'aws-integration': { ko: '디커플링 (SQS·SNS·Kinesis)', order: 17 },
  'aws-containers': { ko: '컨테이너', order: 18 },
  'aws-serverless': { ko: '서버리스', order: 19 },
  'aws-analytics': { ko: '데이터·분석', order: 20 },
  'aws-ml': { ko: '머신러닝 서비스', order: 21 },
  'aws-monitoring': { ko: '모니터링·감사', order: 22 },
  'se': { ko: '소프트웨어 공학', order: 23 },
  'aws-iam-adv': { ko: 'IAM 심화', order: 24 },
  'aws-security': { ko: '암호화·보안 서비스', order: 25 },
  'aws-vpc': { ko: 'VPC', order: 26 },
  'aws-dr': { ko: '재해 복구·마이그레이션', order: 27 },
  'aws-other': { ko: '기타 AWS', order: 28 },
  'db-model': { ko: '데이터 모델링', order: 29 },
  'sql': { ko: 'SQL', order: 30 },
  'ds': { ko: '자료구조', order: 31 },
  'algo': { ko: '알고리즘', order: 32 },
  'infra': { ko: '인프라·DevOps', order: 33 },
  'lang': { ko: '프로그래밍 언어', order: 34 },
};

export function moduleName(id: string): string {
  return MODULES[id]?.ko ?? id;
}
