import ProfileLayout from '~/layouts/profile';
import { Inertia } from '@inertiajs/inertia';
import { useForm } from '@inertiajs/react';

export default function ProfilePage({ profile }) {
  const { data, setData, post, put, delete: destroy, errors } = useForm({
    username: profile?.username || '',
    email: profile?.email || '',
    bio: profile?.bio || '',
    urls: profile?.urls || [''],
  });

  const handleAddURL = () => {
    setData('urls', [...data.urls, '']);
  };

  const handleURLChange = (index, value) => {
    const updatedURLs = [...data.urls];
    updatedURLs[index] = value;
    setData('urls', updatedURLs);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (profile) {
      // Update existing profile
      put('/settings/edit');
    } else {
      // Create new profile
      post('/settings/create');
    }
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete your profile?')) {
      destroy('/settings/delete');
    }
  };

  return (
    <ProfileLayout>
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium">Profile</h3>
          <p className="text-sm text-muted-foreground">
            This is how others will see you on the site.
          </p>
        </div>
        <div className="shrink-0 bg-border h-[1px] w-full" role="none" data-orientation="horizontal" />
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Username */}
          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium">
              Username
            </label>
            <input
              id="username"
              name="username"
              value={data.username}
              onChange={(e) => setData('username', e.target.value)}
              className="flex h-9 w-full rounded-md border px-3 py-1 text-sm"
              placeholder="Enter your username"
            />
            {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              className="flex h-9 w-full rounded-md border px-3 py-1 text-sm"
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <label htmlFor="bio" className="text-sm font-medium">
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              value={data.bio}
              onChange={(e) => setData('bio', e.target.value)}
              className="flex w-full rounded-md border px-3 py-2 text-sm"
              placeholder="Tell us about yourself"
            />
            {errors.bio && <p className="text-sm text-red-500">{errors.bio}</p>}
          </div>

          {/* URLs */}
          <div>
            <label className="text-sm font-medium">URLs</label>
            {data.urls.map((url, index) => (
              <div key={index} className="space-y-2">
                <input
                  value={url}
                  onChange={(e) => handleURLChange(index, e.target.value)}
                  className="flex h-9 w-full rounded-md border px-3 py-1 text-sm"
                  placeholder="Enter a URL"
                />
                {errors[`urls.${index}`] && <p className="text-sm text-red-500">{errors[`urls.${index}`]}</p>}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddURL}
              className="mt-2 text-sm text-blue-500"
            >
              Add URL
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground h-9 px-4 py-2"
          >
            {profile ? 'Update Profile' : 'Create Profile'}
          </button>

          {/* Delete Button */}
          {profile && (
            <button
              type="button"
              onClick={handleDelete}
              className="inline-flex items-center justify-center text-red-500 mt-4"
            >
              Delete Profile
            </button>
          )}
        </form>
      </div>
    </ProfileLayout>
  );
}
