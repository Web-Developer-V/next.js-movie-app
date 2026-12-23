import { pickMainVideo } from "./utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const API_KEY = process.env.NEXT_PUBLIC_TMDB_KEY;

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

// 영화 정보 불러오기
export async function getMoviesData(category: string, page = 1): Promise<TMDBListResponse> {
  try {
    const response = await fetch(`${API_URL}/movie/${category}?language=ko-KR&page=${page}`, {
      ...options,
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - ${category} 조회)`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw new Error(`영화 정보를 불러오는 데 실패했습니다. : ${error}`);
  }
}

// 영화 디테일 불러오기
export async function getMovieDetailData(id: string): Promise<Movie> {
  try {
    const response = await fetch(`${API_URL}/movie/${id}?language=ko-KR`, {
      ...options,
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - 영화 상세 정보 조회)`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw new Error(`영화 상세 정보를 불러오는 데 실패했습니다. : ${error}`);
  }
}

// 영화 디테일 영상 불러오기
export async function getMovieDetailVideoData(id: string) {
  try {
    const response = await fetch(`${API_URL}/movie/${id}/videos`, {
      ...options,
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - 영화 상세 영상 조회)`);
    }

    const result = await response.json();
    return pickMainVideo(result.results);
  } catch (error) {
    console.error(error);
    throw new Error(`영화 상세 영상을 불러오는 데 실패했습니다. : ${error}`);
  }
}

// 영화 출연진 및 스태프 정보 불러오기
export async function getMovieDetailCreditsData(id: string): Promise<MovieCredits> {
  try {
    const response = await fetch(`${API_URL}/movie/${id}/credits`, {
      ...options,
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - 영화 출연자 및 스태프 조회)`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw new Error(`영화 출연자 및 스태프 정보를 불러오는 데 실패했습니다. : ${error}`);
  }
}

// 관련 영화 불러오기
export async function getSimilarMoviesData(id: string): Promise<Movie[]> {
  try {
    const response = await fetch(`${API_URL}/movie/${id}/similar`, {
      ...options,
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - 관련 영화 정보 조회)`);
    }

    const result = await response.json();
    return result.results;
  } catch (error) {
    console.error(error);
    throw new Error(`관련 영화 정보를 불러오는 데 실패했습니다. : ${error}`);
  }
}

// 영화 검색
export async function getMovieSearchData(keyword: string, page = 1): Promise<TMDBListResponse> {
  try {
    const response = await fetch(`${API_URL}/search/movie?language=ko-KR&query=${encodeURIComponent(keyword)}&page=${page}`, {
      ...options,
      next: {
        revalidate: 60 * 60 * 24,
      },
    });

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - 영화 검색)`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
    throw new Error(`영화 검색에 실패했습니다. : ${error}`);
  }
}

export async function fetchMoviesFromRoute(page: number, category: string, keyword: string) {
  try {
    const response = await fetch(`/api/movies?page=${page}&category=${category}&keyword=${encodeURIComponent(keyword)}`);

    if (!response.ok) {
      throw new Error(`TMDB API 요청에 실패했습니다. (상태 코드 : ${response.status} ${response.statusText} - 영화 정보 조회)`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error);
    throw new Error(`영화 정보를 불러오는 데 실패했습니다. : ${error}`);
  }
}
