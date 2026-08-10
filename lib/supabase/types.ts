export type Rsvp = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  friday: boolean;
  saturday: boolean;
  cannot_attend: boolean;
  food_preferences: string | null;
  song_title: string | null;
  song_artist: string | null;
  notes: string | null;
  created_at: string;
};

export type CreateRsvpInput = {
  first_name: string;
  last_name: string;
  email: string;
  friday: boolean;
  saturday: boolean;
  cannot_attend: boolean;
  food_preferences?: string | null;
  song_title?: string | null;
  song_artist?: string | null;
  notes?: string | null;
};

export type Database = {
  public: {
    Tables: {
      rsvps: {
        Row: Rsvp;
        Insert: {
          id?: string;
          first_name: string;
          last_name: string;
          email: string;
          friday: boolean;
          saturday: boolean;
          cannot_attend: boolean;
          food_preferences?: string | null;
          song_title?: string | null;
          song_artist?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: Partial<CreateRsvpInput>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};
