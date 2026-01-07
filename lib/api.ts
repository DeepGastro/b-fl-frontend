// 백엔드 API 응답 구조
export interface StatusResponse {
  round_id: string;
  files: string[];  // 파일명 배열
  count: number;
}

// 파일명 파싱 결과
export interface ParsedFile {
  fileName: string;
  hospitalId: string;
  version: string;
  receivedAt: string;
}

// UI용 시스템 상태
export interface SystemStatus {
  currentRound: string;
  totalHospitals: number;
  completedSubmissions: number;
  files: ParsedFile[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function getSystemStatus(roundId: number): Promise<StatusResponse> {
  const response = await fetch(`${API_BASE_URL}/status?round_id=${roundId}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`서버 응답 오류: ${response.status}`);
  }

  return response.json();
}

// 파일명에서 정보 추출 (예: "HOSP_01_v1.0_weight.pth")
function parseFileName(fileName: string): ParsedFile {
  const match = fileName.match(/^([A-Z]+_\d+)_v(\d+\.\d+)_/);

  return {
    fileName,
    hospitalId: match ? match[1] : 'UNKNOWN',
    version: match ? `v${match[2]}` : 'N/A',
    receivedAt: new Date().toISOString(),
  };
}

export function transformStatusResponse(
  data: StatusResponse,
  totalHospitals: number = 5
): SystemStatus {
  return {
    currentRound: data.round_id,
    totalHospitals,
    completedSubmissions: data.count,
    files: data.files.map(parseFileName),
  };
}

export async function triggerAggregation(): Promise<{ success: boolean; message: string }> {
  const response = await fetch(`${API_BASE_URL}/aggregate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error('Failed to trigger aggregation');
  }
  return response.json();
}
