/**
 * 검색 결과 표시 컴포넌트 (정렬 + 페이지네이션)
 */
import { useState, useEffect } from 'react';
import ProfileCard from './ProfileCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';

const ITEMS_PER_PAGE = 10;

const SearchResults = ({ profiles, posts, totalProfiles, isLoading }) => {
  const [sortBy, setSortBy] = useState('similarity'); // similarity, followers, recent
  const [currentPage, setCurrentPage] = useState(1);

  // 정렬 함수
  const getSortedProfiles = (profilesWithPosts) => {
    const sorted = [...profilesWithPosts];

    switch (sortBy) {
      case 'similarity':
        // 유사도 높은 순 (score 기준)
        return sorted.sort((a, b) => (b.profile.score || 0) - (a.profile.score || 0));

      case 'followers':
        // 팔로워 많은 순
        return sorted.sort((a, b) =>
          (b.profile.follower_count || 0) - (a.profile.follower_count || 0)
        );

      case 'recent':
        // 최근 활동 순 (가장 최근 게시물 날짜 기준)
        return sorted.sort((a, b) => {
          const aLatest = a.posts.length > 0
            ? new Date(a.posts[0].created_at || 0).getTime()
            : 0;
          const bLatest = b.posts.length > 0
            ? new Date(b.posts[0].created_at || 0).getTime()
            : 0;
          return bLatest - aLatest;
        });

      default:
        return sorted;
    }
  };

  // 정렬 또는 검색 결과 변경 시 첫 페이지로 리셋
  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, profiles]);

  // 페이지 변경 시 스크롤 최상단 이동
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  if (isLoading) {
    return null; // 로딩은 SearchPage에서 LoadingProfileCards로 처리
  }

  if (profiles.length === 0) {
    return (
      <div className="rounded-lg bg-slate-100 border border-slate-200 p-12 text-center text-slate-600">
        <p className="text-lg font-medium mb-2">검색 결과가 없습니다</p>
        <p className="text-sm">다른 검색어나 필터 조건으로 시도해보세요.</p>
      </div>
    );
  }

  // 프로필별로 게시물 그룹화
  const profilesWithPosts = profiles.map(profile => {
    const profilePosts = posts.filter(post =>
      post.profile && post.profile.account_name === profile.account_name
    );
    return {
      profile,
      posts: profilePosts
    };
  });

  // 정렬 적용
  const sortedProfiles = getSortedProfiles(profilesWithPosts);

  // 페이지네이션 계산
  const totalPages = Math.ceil(sortedProfiles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProfiles = sortedProfiles.slice(startIndex, endIndex);

  // 페이지 번호 배열 생성 (최대 7개: 1 ... 4 5 6 ... 10)
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {
      // 페이지가 적으면 모두 표시
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // 많으면 ellipsis 포함
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="space-y-6">
      {/* 결과 헤더 + 정렬 드롭다운 */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            검색 결과 {totalProfiles}개
          </h2>
          <p className="text-sm text-muted-foreground">
            {currentPage} / {totalPages} 페이지
          </p>
        </div>

        {/* 정렬 드롭다운 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-600">정렬:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="similarity">유사도 높은 순</SelectItem>
              <SelectItem value="followers">팔로워 많은 순</SelectItem>
              <SelectItem value="recent">최근 활동 순</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 프로필 카드 목록 */}
      <div className="space-y-4">
        {currentProfiles.map(({ profile, posts }, index) => (
          <div
            key={profile._id || index}
            className="animate-in fade-in duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <ProfileCard profile={profile} posts={posts} />
          </div>
        ))}
      </div>

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="flex justify-center pt-4">
          <Pagination>
            <PaginationContent>
              {/* 이전 버튼 */}
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>

              {/* 페이지 번호들 */}
              {pageNumbers.map((pageNum, idx) => (
                <PaginationItem key={idx}>
                  {pageNum === '...' ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      onClick={() => setCurrentPage(pageNum)}
                      isActive={currentPage === pageNum}
                      className="cursor-pointer"
                    >
                      {pageNum}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}

              {/* 다음 버튼 */}
              <PaginationItem>
                <PaginationNext
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
