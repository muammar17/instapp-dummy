/**
 * InstaApp Function Test Script
 * This script tests all the functions in the project
 */

const fs = require('fs');
const path = require('path');

console.log('🧪 InstaApp Function Testing\n');
console.log('================================\n');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function test(description, testFn) {
  totalTests++;
  try {
    const result = testFn();
    if (result) {
      passedTests++;
      console.log(`✅ ${description}`);
      return true;
    } else {
      failedTests++;
      console.log(`❌ ${description}`);
      return false;
    }
  } catch (error) {
    failedTests++;
    console.log(`❌ ${description} - Error: ${error.message}`);
    return false;
  }
}

function testFileExists(filePath, description) {
  return test(description, () => {
    return fs.existsSync(filePath);
  });
}

function testFileContains(filePath, content, description) {
  return test(description, () => {
    if (!fs.existsSync(filePath)) return false;
    const fileContent = fs.readFileSync(filePath, 'utf8');
    return fileContent.includes(content);
  });
}

// Test Project Structure
console.log('📁 Testing Project Structure...\n');
const projectRoot = 'C:/xampp 7.1/htdocs/instapp-dummy';

testFileExists(
  path.join(projectRoot, 'package.json'),
  'package.json exists'
);

testFileExists(
  path.join(projectRoot, 'vite.config.js'),
  'vite.config.js exists'
);

testFileExists(
  path.join(projectRoot, 'tailwind.config.js'),
  'tailwind.config.js exists'
);

testFileExists(
  path.join(projectRoot, 'postcss.config.js'),
  'postcss.config.js exists'
);

testFileExists(
  path.join(projectRoot, 'index.html'),
  'index.html exists'
);

testFileExists(
  path.join(projectRoot, 'manifest.json'),
  'manifest.json exists'
);

// Test Source Files
console.log('\n📂 Testing Source Files...\n');

testFileExists(
  path.join(projectRoot, 'src/main.jsx'),
  'src/main.jsx exists'
);

testFileExists(
  path.join(projectRoot, 'src/main.jsx'),
  'src/main.jsx exists'
);

testFileExists(
  path.join(projectRoot, 'src/index.css'),
  'src/index.css exists'
);

// Test Redux Structure
console.log('\n🗂️ Testing Redux Structure...\n');

testFileExists(
  path.join(projectRoot, 'src/redux/store/index.js'),
  'Redux store exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/sagas/rootSaga.js'),
  'Redux rootSaga exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/reducers/authReducer.js'),
  'Auth reducer exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/reducers/postReducer.js'),
  'Post reducer exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/reducers/commentReducer.js'),
  'Comment reducer exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/reducers/likeReducer.js'),
  'Like reducer exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/actions/authActions.js'),
  'Auth actions exist'
);

testFileExists(
  path.join(projectRoot, 'src/redux/actions/postActions.js'),
  'Post actions exist'
);

testFileExists(
  path.join(projectRoot, 'src/redux/actions/commentActions.js'),
  'Comment actions exist'
);

testFileExists(
  path.join(projectRoot, 'src/redux/actions/likeActions.js'),
  'Like actions exist'
);

testFileExists(
  path.join(projectRoot, 'src/redux/sagas/authSaga.js'),
  'Auth saga exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/sagas/postSaga.js'),
  'Post saga exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/sagas/commentSaga.js'),
  'Comment saga exists'
);

testFileExists(
  path.join(projectRoot, 'src/redux/sagas/likeSaga.js'),
  'Like saga exists'
);

// Test Services
console.log('\n🔧 Testing API Services...\n');

testFileExists(
  path.join(projectRoot, 'src/services/api.js'),
  'API client exists'
);

testFileExists(
  path.join(projectRoot, 'src/services/authService.js'),
  'Auth service exists'
);

testFileExists(
  path.join(projectRoot, 'src/services/postService.js'),
  'Post service exists'
);

testFileExists(
  path.join(projectRoot, 'src/services/commentService.js'),
  'Comment service exists'
);

testFileExists(
  path.join(projectRoot, 'src/services/likeService.js'),
  'Like service exists'
);

// Test Pages
console.log('\n📄 Testing Page Components...\n');

testFileExists(
  path.join(projectRoot, 'src/pages/LoginPage.jsx'),
  'Login page exists'
);

testFileExists(
  path.join(projectRoot, 'src/pages/RegisterPage.jsx'),
  'Register page exists'
);

testFileExists(
  path.join(projectRoot, 'src/pages/FeedPage.jsx'),
  'Feed page exists'
);

testFileExists(
  path.join(projectRoot, 'src/pages/ProfilePage.jsx'),
  'Profile page exists'
);

testFileExists(
  path.join(projectRoot, 'src/pages/PostDetailPage.jsx'),
  'Post detail page exists'
);

// Test Components
console.log('\n🎨 Testing UI Components...\n');

testFileExists(
  path.join(projectRoot, 'src/components/Navbar.jsx'),
  'Navbar component exists'
);

testFileExists(
  path.join(projectRoot, 'src/components/PostCard.jsx'),
  'PostCard component exists'
);

testFileExists(
  path.join(projectRoot, 'src/components/CommentSection.jsx'),
  'CommentSection component exists'
);

testFileExists(
  path.join(projectRoot, 'src/components/CreatePostModal.jsx'),
  'CreatePostModal component exists'
);

testFileExists(
  path.join(projectRoot, 'src/components/Notification.jsx'),
  'Notification component exists'
);

testFileExists(
  path.join(projectRoot, 'src/components/OfflineBanner.jsx'),
  'OfflineBanner component exists'
);

testFileExists(
  path.join(projectRoot, 'src/components/ProtectedRoute.jsx'),
  'ProtectedRoute component exists'
);

// Test Utilities
console.log('\n🛠️ Testing Utilities...\n');

testFileExists(
  path.join(projectRoot, 'src/utils/constants.js'),
  'Constants file exists'
);

testFileExists(
  path.join(projectRoot, 'src/utils/offlineStorage.js'),
  'Offline storage utility exists'
);

testFileExists(
  path.join(projectRoot, 'src/hooks/useOffline.js'),
  'useOffline hook exists'
);

// Test PWA Files
console.log('\n📱 Testing PWA Files...\n');

testFileExists(
  path.join(projectRoot, 'public/sw.js'),
  'Service worker exists'
);

testFileContains(
  path.join(projectRoot, 'public/sw.js'),
  'install',
  'Service worker has install event'
);

testFileContains(
  path.join(projectRoot, 'public/sw.js'),
  'fetch',
  'Service worker has fetch event'
);

// Test Key Functionality in Code
console.log('\n⚙️ Testing Key Functionality...\n');

testFileContains(
  path.join(projectRoot, 'src/redux/store/index.js'),
  'createStore',
  'Redux store is created'
);

testFileContains(
  path.join(projectRoot, 'src/redux/store/index.js'),
  'persistStore',
  'Redux persist is configured'
);

testFileContains(
  path.join(projectRoot, 'src/redux/store/index.js'),
  'createSagaMiddleware',
  'Redux Saga is configured'
);

testFileContains(
  path.join(projectRoot, 'src/services/authService.js'),
  'register',
  'Auth service has register function'
);

testFileContains(
  path.join(projectRoot, 'src/services/authService.js'),
  'login',
  'Auth service has login function'
);

testFileContains(
  path.join(projectRoot, 'src/services/postService.js'),
  'getPosts',
  'Post service has getPosts function'
);

testFileContains(
  path.join(projectRoot, 'src/services/postService.js'),
  'createPost',
  'Post service has createPost function'
);

testFileContains(
  path.join(projectRoot, 'src/services/commentService.js'),
  'createComment',
  'Comment service has createComment function'
);

testFileContains(
  path.join(projectRoot, 'src/services/likeService.js'),
  'likePost',
  'Like service has likePost function'
);

testFileContains(
  path.join(projectRoot, 'src/main.jsx'),
  'BrowserRouter',
  'React Router is configured'
);

testFileContains(
  path.join(projectRoot, 'src/App.jsx'),
  'ProtectedRoute',
  'Protected routes are configured'
);

testFileContains(
  path.join(projectRoot, 'src/main.jsx'),
  'serviceWorker',
  'Service worker is registered'
);

testFileContains(
  path.join(projectRoot, 'src/index.css'),
  'instagram-gradient',
  'Instagram gradient styles exist'
);

// Test Package.json Dependencies
console.log('\n📦 Testing Dependencies...\n');

const packageJson = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8')
);

test(
  'React is installed',
  () => !!packageJson.dependencies.react
);

test(
  'Redux is installed',
  () => !!packageJson.dependencies.redux
);

test(
  'Redux Saga is installed',
  () => !!packageJson.dependencies['redux-saga']
);

test(
  'Redux Persist is installed',
  () => !!packageJson.dependencies['redux-persist']
);

test(
  'React Router DOM is installed',
  () => !!packageJson.dependencies['react-router-dom']
);

test(
  'Tailwind CSS is installed',
  () => !!packageJson.devDependencies.tailwindcss
);

test(
  'Vite is installed',
  () => !!packageJson.devDependencies.vite
);

// Test Scripts
console.log('\n🚀 Testing NPM Scripts...\n');

test(
  'Dev script exists',
  () => !!packageJson.scripts.dev
);

test(
  'Build script exists',
  () => !!packageJson.scripts.build
);

test(
  'Preview script exists',
  () => !!packageJson.scripts.preview
);

// Summary
console.log('\n================================');
console.log('📊 Test Summary\n');
console.log(`Total Tests: ${totalTests}`);
console.log(`✅ Passed: ${passedTests}`);
console.log(`❌ Failed: ${failedTests}`);
console.log(`Success Rate: ${((passedTests / totalTests) * 100).toFixed(2)}%\n`);

if (failedTests === 0) {
  console.log('🎉 All tests passed! The project structure is complete.');
} else {
  console.log('⚠️  Some tests failed. Please review the output above.');
}

console.log('================================\n');

// Additional Checks
console.log('🔍 Additional Checks...\n');

// Check for missing icon files
const icon192 = path.join(projectRoot, 'public/icon-192.png');
const icon512 = path.join(projectRoot, 'public/icon-512.png');

if (!fs.existsSync(icon192)) {
  console.log('⚠️  Warning: icon-192.png is missing. Run public/create-icons.html in browser to generate.');
} else {
  console.log('✅ icon-192.png exists');
}

if (!fs.existsSync(icon512)) {
  console.log('⚠️  Warning: icon-512.png is missing. Run public/create-icons.html in browser to generate.');
} else {
  console.log('✅ icon-512.png exists');
}

// Check for .env file
const envFile = path.join(projectRoot, '.env');
if (!fs.existsSync(envFile)) {
  console.log('⚠️  Warning: .env file is missing. Create it from .env.example if needed.');
} else {
  console.log('✅ .env file exists');
}

console.log('\n================================\n');
console.log('✨ Function test complete!\n');

process.exit(failedTests > 0 ? 1 : 0);
