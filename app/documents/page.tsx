'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import FuturisticNavbar from '@/components/FuturisticNavbar';
import FuturisticSidebar from '@/components/FuturisticSidebar';
import DocumentUpload from '@/components/DocumentUpload';

export default function DocumentsPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
        <FuturisticNavbar />
        <div className="flex">
          <FuturisticSidebar />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 mt-16 ml-20 lg:ml-80">
            <DocumentUpload />
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
