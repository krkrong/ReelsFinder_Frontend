/**
 * 인플루언서 검색 폼 컴포넌트 (Accordion 적용)
 */
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const SearchForm = ({ onSearch, isLoading, isCollapsed, setIsCollapsed }) => {
  const [query, setQuery] = useState('');
  const [keywords, setKeywords] = useState('');
  const [minFollowers, setMinFollowers] = useState('');
  const [maxFollowers, setMaxFollowers] = useState('');
  const [minEngagement, setMinEngagement] = useState('');
  const [postType, setPostType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const searchParams = {
      query: query || null,
      keywords: keywords ? keywords.split(',').map(k => k.trim()) : null,
      min_followers: minFollowers ? parseInt(minFollowers) : null,
      max_followers: maxFollowers ? parseInt(maxFollowers) : null,
      min_engagement_rate: minEngagement ? parseFloat(minEngagement) : null,
      search_posts: true, // 항상 2단계 검색
      post_type: postType || null,
      profile_limit: 20,
      post_limit: 50,
    };

    onSearch(searchParams);
    // 검색 후 자동으로 접기 (선택사항)
    // setIsCollapsed && setIsCollapsed(true);
  };

  return (
    <div className="pb-4">
      <Card className="shadow-lg">
        <CardContent className="p-0">
          <Accordion type="single" collapsible defaultValue="search-form">
            <AccordionItem value="search-form" className="border-none">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div className="flex items-center gap-2 text-lg font-semibold">
                  🔍 검색 조건
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* 검색어 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">검색어</label>
                    <Textarea
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="예: 립스틱 홍보를 하고 싶다. 컬러별 상세 발색에 집중하고 싶으면 입술 확대 발색 컷 연출을 잘하는 채널"
                      rows={3}
                      className="resize-none"
                    />
                  </div>

                  {/* 게시물 타입 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">게시물 타입</label>
                    <Select value={postType} onValueChange={setPostType}>
                      <SelectTrigger>
                        <SelectValue placeholder="전체" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">전체</SelectItem>
                        <SelectItem value="post">일반 게시물</SelectItem>
                        <SelectItem value="reel">릴스</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* 키워드 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">키워드 (쉼표로 구분)</label>
                    <Input
                      type="text"
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      placeholder="예: beauty, makeup, lipstick"
                    />
                  </div>

                  {/* 팔로워 수 범위 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">최소 팔로워 수</label>
                      <Input
                        type="number"
                        value={minFollowers}
                        onChange={(e) => setMinFollowers(e.target.value)}
                        placeholder="10000"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">최대 팔로워 수</label>
                      <Input
                        type="number"
                        value={maxFollowers}
                        onChange={(e) => setMaxFollowers(e.target.value)}
                        placeholder="100000"
                      />
                    </div>
                  </div>

                  {/* 최소 참여율 */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">최소 참여율 (%)</label>
                    <Input
                      type="number"
                      step="0.1"
                      value={minEngagement}
                      onChange={(e) => setMinEngagement(e.target.value)}
                      placeholder="3.0"
                    />
                  </div>

                  {/* 검색 버튼 */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full"
                    size="lg"
                  >
                    {isLoading ? '검색 중...' : '🔍 검색하기'}
                  </Button>
                </form>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
};

export default SearchForm;
