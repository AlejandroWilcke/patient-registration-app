const API_BASE_URL = '/api';

export type ApiValidationErrors = Record<string, string[]>;

type ApiErrorResponse<E extends ApiValidationErrors = ApiValidationErrors> = {
    message?: string;
    errors?: E;
};

type ApiRequestOptions = RequestInit & {
    searchParams?: Record<string, string | number | boolean | null | undefined>;
};

export class ApiValidationError<
    E extends ApiValidationErrors = ApiValidationErrors,
> extends Error {
    status: number;
    errors: E;

    constructor(message: string, errors: E) {
        super(message);

        this.name = 'ApiValidationError';
        this.status = 422;
        this.errors = errors;

        Object.setPrototypeOf(this, ApiValidationError.prototype);
    }
}

export class ApiRequestError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);

        this.name = 'ApiRequestError';
        this.status = status;

        Object.setPrototypeOf(this, ApiRequestError.prototype);
    }
}

function buildUrl(path: string, searchParams?: ApiRequestOptions['searchParams']) {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${API_BASE_URL}${normalizedPath}`;

    if (!searchParams) {
        return url;
    }

    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            params.set(key, String(value));
        }
    });

    const queryString = params.toString();

    return queryString ? `${url}?${queryString}` : url;
}

async function parseJson<T>(response: Response): Promise<T | null> {
    const text = await response.text();

    if (!text) {
        return null;
    }

    try {
        return JSON.parse(text) as T;
    } catch {
        return null;
    }
}

export async function apiRequest<T>(
    path: string,
    options: ApiRequestOptions = {}
): Promise<T> {
    const { searchParams, headers: customHeaders, ...fetchOptions } = options;

    const headers = new Headers(customHeaders);

    headers.set('Accept', 'application/json');

    const response = await fetch(buildUrl(path, searchParams), {
        ...fetchOptions,
        headers,
    });

    const json = await parseJson<T & ApiErrorResponse>(response);

    if (!response.ok) {
        if (response.status === 422 && json?.errors) {
            throw new ApiValidationError(
                json.message ?? 'The submitted data is invalid.',
                json.errors
            );
        }

        throw new ApiRequestError(
            json?.message ?? 'Unexpected API error.',
            response.status
        );
    }

    return json as T;
}
