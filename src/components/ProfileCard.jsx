/**
 * 프로필 카드 컴포넌트 (세로형 레이아웃)
 */
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';
import PostCarousel from './PostCarousel';

// AI 기반 매칭 이유 생성 (임시)
const generateMatchReason = (profile, posts) => {
  const reasons = [];

  // 벡터 검색 유사도
  if (profile.score && profile.score > 0.7) {
    reasons.push(`검색 요구사항과 ${(profile.score * 100).toFixed(0)}% 유사`);
  }

  // 키워드 매칭
  if (profile.keywords && profile.keywords.length > 0) {
    const topKeywords = profile.keywords.slice(0, 3).map(k => `#${k}`).join(' ');
    reasons.push(`${topKeywords} 키워드 보유`);
  }

  // 통계 기반
  if (profile.engagement_rate && profile.engagement_rate > 5) {
    reasons.push(`높은 참여율 (${profile.engagement_rate.toFixed(1)}%)`);
  }

  if (profile.follower_count && profile.follower_count > 50000) {
    reasons.push(`팔로워 ${(profile.follower_count / 1000).toFixed(0)}K+`);
  }

  // 게시물 기반
  if (posts && posts.length > 0) {
    const bestPost = posts.reduce((best, current) =>
      (current.score || 0) > (best.score || 0) ? current : best
    , posts[0]);

    if (bestPost.score && bestPost.score > 0.8) {
      reasons.push(`최근 게시물이 검색 의도와 매우 유사`);
    }
  }

  return reasons.length > 0 ? reasons.join(' · ') : '검색 조건과 일치하는 인플루언서';
};

const ProfileCard = ({ profile, posts }) => {
  const matchReason = generateMatchReason(profile, posts);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="space-y-6">
          {/* 상단: 프로필 정보 */}
          <div className="space-y-4">
            {/* 프로필 사진 + 계정명 */}
            <div className="flex items-center gap-3">
              {profile.profile_pic_url && (
                <img
                  src={profile.profile_pic_url}
                  alt={profile.account_name}
                  className="w-16 h-16 rounded-full border-2 border-purple-200 object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-slate-900 truncate">
                  @{profile.account_name}
                </h3>
                {profile.score && (
                  <Badge variant="secondary" className="mt-1">
                    유사도 {(profile.score * 100).toFixed(0)}%
                  </Badge>
                )}
              </div>
            </div>

            {/* AI 매칭 이유 */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-semibold text-purple-900">매칭 이유</span>
              </div>
              <p className="text-sm text-purple-800 leading-relaxed">
                {matchReason}
              </p>
            </div>

            {/* Bio */}
            {profile.bio && (
              <p className="text-sm text-slate-600 line-clamp-2">
                {profile.bio}
              </p>
            )}

            {/* 통계 + 키워드 */}
            <div className="flex items-start gap-4">
              {/* 통계 */}
              <div className="grid grid-cols-3 gap-2 flex-1">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">팔로워</div>
                  <div className="text-sm font-semibold text-slate-900 mt-1">
                    {profile.follower_count?.toLocaleString() || 0}
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">참여율</div>
                  <div className="text-sm font-semibold text-slate-900 mt-1">
                    {profile.engagement_rate?.toFixed(1) || 0}%
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <div className="text-xs text-slate-500">평균 좋아요</div>
                  <div className="text-sm font-semibold text-slate-900 mt-1">
                    {Math.round(profile.avg_likes || 0).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* 키워드 태그 */}
              {profile.keywords && profile.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 flex-1">
                  {profile.keywords.slice(0, 5).map((keyword, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      #{keyword}
                    </Badge>
                  ))}
                  {profile.keywords.length > 5 && (
                    <Badge variant="outline" className="text-xs text-muted-foreground">
                      +{profile.keywords.length - 5}
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 하단: 게시물 캐러셀 (전체 너비) */}
          <div className="border-t pt-4">
            <div className="mb-3">
              <h4 className="text-sm font-semibold text-slate-700">대표 게시물</h4>
              <p className="text-xs text-muted-foreground">
                가장 유사도가 높은 게시물부터 표시됩니다
              </p>
            </div>
            <PostCarousel posts={posts} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
