import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Upload, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useBulkImportMovies } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { Movie as BackendMovie } from '../backend';

export function BulkImportForm() {
  const [jsonData, setJsonData] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const bulkImportMutation = useBulkImportMovies();

  const validateAndParse = (data: string): BackendMovie[] | null => {
    try {
      const parsed = JSON.parse(data);
      
      if (!Array.isArray(parsed)) {
        setValidationError('Dữ liệu phải là một mảng các đối tượng phim');
        return null;
      }

      for (const movie of parsed) {
        if (!movie.title || !movie.year || !movie.synopsis || !movie.posterUrl || !movie.quality || !movie.source) {
          setValidationError('Mỗi phim phải có: title, year, synopsis, posterUrl, quality, source');
          return null;
        }

        if (!['720p', '1080p', '4K'].includes(movie.quality)) {
          setValidationError('Chất lượng phải là 720p, 1080p hoặc 4K');
          return null;
        }
      }

      setValidationError(null);
      return parsed;
    } catch (error) {
      setValidationError('JSON không hợp lệ. Vui lòng kiểm tra cú pháp.');
      return null;
    }
  };

  const handleImport = async () => {
    const movies = validateAndParse(jsonData);
    
    if (!movies) {
      return;
    }

    try {
      await bulkImportMutation.mutateAsync(movies);
      toast.success(`Đã nhập thành công ${movies.length} phim!`);
      setJsonData('');
    } catch (error) {
      toast.error('Không thể nhập dữ liệu. Vui lòng thử lại.');
    }
  };

  const exampleData = [
    {
      title: "Tên Phim Ví Dụ",
      year: 2024,
      synopsis: "Mô tả phim...",
      cast: "Diễn viên 1, Diễn viên 2",
      posterUrl: "https://example.com/poster.jpg",
      trailerUrl: "https://youtube.com/watch?v=...",
      quality: "1080p",
      streamingLinks: [
        {
          siteName: "PhimMoi",
          url: "https://phimmoi.net/phim/...",
          quality: "1080p"
        }
      ],
      source: "PhimMoi"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="jsonData">Dữ Liệu JSON</Label>
        <Textarea
          id="jsonData"
          value={jsonData}
          onChange={(e) => setJsonData(e.target.value)}
          placeholder="Dán dữ liệu JSON ở đây..."
          rows={15}
          className="font-mono text-sm"
        />
      </div>

      {validationError && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{validationError}</AlertDescription>
        </Alert>
      )}

      <div className="flex gap-4">
        <Button
          onClick={handleImport}
          disabled={!jsonData || bulkImportMutation.isPending}
          className="flex-1"
        >
          {bulkImportMutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Đang nhập...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4 mr-2" />
              Nhập Dữ Liệu
            </>
          )}
        </Button>
        <Button
          variant="outline"
          onClick={() => setJsonData(JSON.stringify(exampleData, null, 2))}
        >
          Xem Ví Dụ
        </Button>
      </div>

      <Alert>
        <CheckCircle2 className="h-4 w-4" />
        <AlertDescription>
          <strong>Định dạng:</strong> Dữ liệu phải là mảng JSON với các trường: title, year, synopsis, cast, posterUrl, trailerUrl, quality (720p/1080p/4K), streamingLinks, source.
        </AlertDescription>
      </Alert>
    </div>
  );
}
