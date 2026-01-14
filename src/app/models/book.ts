export interface Book {
  key: string;                // Identifiant sous forme /works/id (ex: /works/OL17365W)
  title: string;
  edition_count: number;
  cover_id: number;
  first_publish_year: number; // Avec underscore pour matcher l'API réelle
  subtitle: string;
  description: string;
}
