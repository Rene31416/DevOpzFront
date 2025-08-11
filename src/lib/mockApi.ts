
export type Project = { id: string; name: string };
export type ProjectDetail = { id: string; name: string; description: string };

export type ApiListResponse = {
  statusCode: number;
  message: string;
  data: Project[];
};

export type ApiDetailResponse = {
  statusCode: number;
  message: string;
  data: ProjectDetail;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function mockFetch(url: string): Promise<ApiListResponse | ApiDetailResponse> {
  await wait(600 + Math.random() * 400);

  if (url.endsWith('/api/v1/projects/list')) {
    return {
      statusCode: 200,
      message: 'Successful API response',
      data: [
        { name: 'project1', id: 'f9db89e5-bf82-4a96-841c-6978698a0ffb' },
        { name: 'project2', id: '798a6a01-6915-4b6a-84e5-8b51eecac06d' },
        { name: 'New Project', id: 'efcad8ee-3823-43e3-a6ad-52c0a1b97029' },
        { name: 'project2', id: 'af15557c-0ed4-435f-95e2-67e814b310c7' },
      ],
    } as ApiListResponse;
  }

  const idMatch = url.match(/\/api\/v1\/projects\/(.*)$/);
  if (idMatch) {
    const id = idMatch[1];
    const name = id === 'f9db89e5-bf82-4a96-841c-6978698a0ffb' ? 'project1' : 'projectX';
    return {
      statusCode: 200,
      message: 'Successful API response',
      data: {
        description:
          id === 'f9db89e5-bf82-4a96-841c-6978698a0ffb'
            ? 'wuabalabadopdoooop1'
            : 'Example description for a mocked project.',
        id,
        name,
      },
    } as ApiDetailResponse;
  }

  throw new Error('Unknown endpoint in mockFetch');
}
