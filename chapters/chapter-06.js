const chapter06 = {
    id: 6,
    title: "Navigation in Compose",
    xp: 250,
    lessons: [
        {
            title: "Navigation Basics",
            content: `
                <h3>Navigation Component</h3>
                <p>Compose uses Navigation Compose library for screen navigation.</p>
                
                <h3>Setup</h3>
                <pre><code>dependencies {
    implementation("androidx.navigation:navigation-compose:2.7.0")
}</code></pre>
                
                <h3>Basic Navigation</h3>
                <pre><code>// Define routes
sealed class Screen(val route: String) {
    object Home : Screen("home")
    object Profile : Screen("profile")
    object Settings : Screen("settings")
}

// NavHost setup
@Composable
fun AppNavigation() {
    val navController = rememberNavController()
    
    NavHost(
        navController = navController,
        startDestination = Screen.Home.route
    ) {
        composable(Screen.Home.route) {
            HomeScreen(
                onNavigateToProfile = { 
                    navController.navigate(Screen.Profile.route) 
                }
            )
        }
        
        composable(Screen.Profile.route) {
            ProfileScreen(
                onBack = { navController.popBackStack() }
            )
        }
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Route Naming:</strong>
                        <p>Use string constants or sealed classes for routes to avoid typos and enable type safety.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Passing Arguments",
            content: `
                <h3>Required Arguments</h3>
                <pre><code>// Define route with argument
composable(
    route = "profile/{userId}",
    arguments = listOf(
        navArgument("userId") { type = NavType.StringType }
    )
) { backStackEntry ->
    val userId = backStackEntry.arguments?.getString("userId")
    ProfileScreen(userId = userId)
}

// Navigate with argument
navController.navigate("profile/user123")</code></pre>
                
                <h3>Optional Arguments</h3>
                <pre><code>composable(
    route = "product?productId={productId}",
    arguments = listOf(
        navArgument("productId") {
            type = NavType.StringType
            defaultValue = null
            nullable = true
        }
    )
) { backStackEntry ->
    val productId = backStackEntry.arguments?.getString("productId")
    ProductScreen(productId = productId)
}

// Navigate with optional argument
navController.navigate("product?productId=abc123")</code></pre>
                
                <h3>Type-Safe Arguments</h3>
                <pre><code>// Define argument type
enum class ProductType { DIGITAL, PHYSICAL }

composable(
    route = "product/{type}",
    typeMap = mapOf(
        "type" to navTypeOf&lt;ProductType&gt;()
    )
) { backStackEntry ->
    val type = backStackEntry.toRoute&lt;ProductType&gt;()
    ProductScreen(type)
}</code></pre>
            `
        },
        {
            title: "Bottom Navigation",
            content: `
                <h3>Bottom Navigation Bar</h3>
                <pre><code>val items = listOf(
    Screen.Home,
    Screen.Search,
    Screen.Favorites,
    Screen.Profile
)

@Composable
fun MainScreen() {
    val navController = rememberNavController()
    
    Scaffold(
        bottomBar = {
            NavigationBar {
                val navBackStackEntry by navController.currentBackStackEntryAsState()
                val currentRoute = navBackStackEntry?.destination?.route
                
                items.forEach { screen ->
                    NavigationBarItem(
                        selected = currentRoute == screen.route,
                        onClick = {
                            navController.navigate(screen.route) {
                                popUpTo(navController.graph.startDestinationId) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        },
                        icon = { Icon(screen.icon, contentDescription = null) },
                        label = { Text(screen.title) }
                    )
                }
            }
        }
    ) { padding ->
        NavHost(
            navController = navController,
            startDestination = Screen.Home.route,
            modifier = Modifier.padding(padding)
        ) {
            // Composables
        }
    }
}</code></pre>
                
                <div class="highlight-box">
                    <strong>Navigation Options:</strong>
                    <ul>
                        <li><code>launchSingleTop</code> - Don't create duplicate destinations</li>
                        <li><code>popUpTo</code> - Pop back stack to a destination</li>
                        <li><code>restoreState</code> - Restore previously saved state</li>
                    </ul>
                </div>
            `
        },
        {
            title: "Navigation Drawer",
            content: `
                <h3>Modal Navigation Drawer</h3>
                <pre><code>@Composable
fun DrawerContent(
    navController: NavController,
    onCloseDrawer: () -> Unit
) {
    Column(modifier = Modifier.fillMaxSize()) {
        // Header
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(150.dp)
                .background(MaterialTheme.colorScheme.primary),
            contentAlignment = Alignment.Center
        ) {
            Text("App Name", style = MaterialTheme.typography.headlineMedium)
        }
        
        // Menu items
        NavigationDrawerItem(
            label = { Text("Home") },
            selected = false,
            onClick = {
                navController.navigate(Screen.Home.route)
                onCloseDrawer()
            }
        )
        
        NavigationDrawerItem(
            label = { Text("Settings") },
            selected = false,
            onClick = {
                navController.navigate(Screen.Settings.route)
                onCloseDrawer()
            }
        )
    }
}

@Composable
fun AppWithDrawer() {
    val drawerState = rememberDrawerState(DrawerValue.Closed)
    val scope = rememberCoroutineScope()
    
    ModalNavigationDrawer(
        drawerState = drawerState,
        drawerContent = {
            DrawerContent(
                navController = navController,
                onCloseDrawer = { 
                    scope.launch { drawerState.close() }
                }
            )
        }
    ) {
        // Main content
        MainContent()
    }
}</code></pre>
            `
        },
        {
            title: "Deep Links",
            content: `
                <h3>What are Deep Links?</h3>
                <p>Deep links allow external apps or websites to navigate directly to specific screens in your app.</p>
                
                <h3>Define Deep Link</h3>
                <pre><code>composable(
    route = "product/{productId}",
    deepLinks = listOf(
        navDeepLink {
            uriPattern = "https://myapp.com/product/{productId}"
            action = Intent.ACTION_VIEW
        }
    )
) { backStackEntry ->
    val productId = backStackEntry.arguments?.getString("productId")
    ProductScreen(productId)
}</code></pre>
                
                <h3>AndroidManifest.xml</h3>
                <pre><code>&lt;activity android:name=".MainActivity"&gt;
    &lt;intent-filter&gt;
        &lt;action android:name="android.intent.action.VIEW" /&gt;
        &lt;category android:name="android.intent.category.DEFAULT" /&gt;
        &lt;category android:name="android.intent.category.BROWSABLE" /&gt;
        &lt;data android:scheme="https" android:host="myapp.com" /&gt;
    &lt;/intent-filter&gt;
&lt;/activity&gt;</code></pre>
                
                <h3>Handle Deep Link Intent</h3>
                <pre><code>val navController = rememberNavController()
val navHostController = rememberNavController()

LaunchedEffect(Unit) {
    navController.handleDeepLink(Intent(Intent.ACTION_VIEW, Uri.parse("https://myapp.com/product/123")))
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🔗</span>
                    <div class="tip-content">
                        <strong>Use Cases:</strong>
                        <p>Push notifications, email links, social media sharing, web-to-app handoff.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Navigation with ViewModel",
            content: `
                <h3>ViewModel per Screen</h3>
                <pre><code>composable(Screen.Profile.route) {
    val viewModel: ProfileViewModel = hiltViewModel()
    ProfileScreen(viewModel = viewModel)
}

// With arguments
composable(
    route = "profile/{userId}",
    arguments = listOf(navArgument("userId") { type = NavType.StringType })
) { backStackEntry ->
    val userId = backStackEntry.arguments?.getString("userId")
    val viewModel: ProfileViewModel = hiltViewModel()
    
    LaunchedEffect(userId) {
        viewModel.loadUser(userId)
    }
    
    ProfileScreen(viewModel = viewModel)
}</code></pre>
                
                <h3>Shared ViewModel</h3>
                <pre><code>// Share ViewModel between screens
composable(Screen.Home.route) {
    val sharedViewModel: SharedViewModel = hiltViewModel()
    HomeScreen(
        sharedViewModel = sharedViewModel,
        onNavigateToDetails = { navController.navigate(Screen.Details.route) }
    )
}

composable(Screen.Details.route) {
    val sharedViewModel: SharedViewModel = hiltViewModel()
    DetailsScreen(sharedViewModel = sharedViewModel)
}</code></pre>
                
                <h3>Navigation Events from ViewModel</h3>
                <pre><code>class ProfileViewModel : ViewModel() {
    private val _navigationEvent = Channel&lt;NavigationEvent&gt;()
    val navigationEvent = _navigationEvent.receiveAsFlow()
    
    fun onSaveClick() {
        viewModelScope.launch {
            // Save data
            _navigationEvent.send(NavigationEvent.Back)
        }
    }
}

@Composable
fun ProfileScreen(viewModel: ProfileViewModel) {
    LaunchedEffect(Unit) {
        viewModel.navigationEvent.collect { event ->
            when (event) {
                is NavigationEvent.Back -> navController.popBackStack()
                is NavigationEvent.ToProfile -> navController.navigate("profile/\${event.id}")
            }
        }
    }
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "What function creates a NavController in Compose?",
            options: ["createNavController()", "rememberNavController()", "navController()", "newNavController()"],
            correct: 1,
            explanation: "rememberNavController() creates and remembers a NavController instance."
        },
        {
            question: "How do you pass required arguments in navigation?",
            options: [
                "As function parameters",
                "In the route string like 'profile/{userId}'",
                "Through Intent extras",
                "Using SharedPreferences"
            ],
            correct: 1,
            explanation: "Arguments are defined in the route pattern and accessed from backStackEntry.arguments."
        },
        {
            question: "What does launchSingleTop do?",
            options: [
                "Launches the app at the top screen",
                "Prevents creating duplicate destinations on top of each other",
                "Launches the first screen",
                "Enables animations"
            ],
            correct: 1,
            explanation: "launchSingleTop prevents creating a new instance of the destination if it's already on top."
        },
        {
            question: "Which component is used for bottom navigation?",
            options: ["BottomBar", "NavigationBar", "TabBar", "BottomNavigationView"],
            correct: 1,
            explanation: "NavigationBar is the Material 3 component for bottom navigation in Compose."
        },
        {
            question: "How do you handle deep links in Compose?",
            options: [
                "Use Intent directly",
                "Add navDeepLink to composable() and handle in manifest",
                "Use DeepLinkManager",
                "Deep links aren't supported in Compose"
            ],
            correct: 1,
            explanation: "Add navDeepLink to your composable definition and configure the intent filter in AndroidManifest.xml."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the navigation setup:",
            code: `val navController = ______NavController()

NavHost(navController, startDestination = "home") {
    composable("home") { HomeScreen() }
}`,
            blanks: ["remember"],
            hints: ["This function remembers the NavController"]
        },
        {
            type: "fill-blank",
            question: "Define a route with argument:",
            code: `composable(
    route = "user/{______}",
    arguments = listOf(navArgument("userId") { type = NavType.StringType })
) { UserScreen() }`,
            blanks: ["userId"],
            hints: ["The argument name in the route"]
        }
    ],
    codeChallenge: {
        title: "Build Navigation with Bottom Bar",
        description: "Create a navigation structure with bottom navigation bar containing 3 tabs.",
        requirements: [
            "Create 3 screens: Home, Search, Profile",
            "Implement bottom navigation bar",
            "Handle navigation between tabs",
            "Save and restore state when switching tabs",
            "Show correct icon and label for each tab"
        ],
        starterCode: `import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.navigation.NavHostController
import androidx.navigation.compose.*

sealed class Screen(val route: String, val title: String, val icon: ImageVector) {
    object Home : Screen("home", "Home", Icons.Default.Home)
    object Search : Screen("search", "Search", Icons.Default.Search)
    object Profile : Screen("profile", "Profile", Icons.Default.Person)
}

@Composable
fun AppNavigation() {
    // TODO: Implement navigation with bottom bar
}`,
        solution: `import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.navigation.NavHostController
import androidx.navigation.compose.*

sealed class Screen(val route: String, val title: String, val icon: ImageVector) {
    object Home : Screen("home", "Home", Icons.Default.Home)
    object Search : Screen("search", "Search", Icons.Default.Search)
    object Profile : Screen("profile", "Profile", Icons.Default.Person)
}

val items = listOf(Screen.Home, Screen.Search, Screen.Profile)

@Composable
fun AppNavigation() {
    val navController = rememberNavController()
    
    Scaffold(
        bottomBar = {
            NavigationBar {
                val navBackStackEntry by navController.currentBackStackEntryAsState()
                val currentRoute = navBackStackEntry?.destination?.route
                
                items.forEach { screen ->
                    NavigationBarItem(
                        selected = currentRoute == screen.route,
                        onClick = {
                            navController.navigate(screen.route) {
                                popUpTo(navController.graph.startDestinationId) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        },
                        icon = { Icon(screen.icon, contentDescription = null) },
                        label = { Text(screen.title) }
                    )
                }
            }
        }
    ) { padding ->
        NavHost(
            navController = navController,
            startDestination = Screen.Home.route,
            modifier = Modifier.padding(padding)
        ) {
            composable(Screen.Home.route) { HomeScreen() }
            composable(Screen.Search.route) { SearchScreen() }
            composable(Screen.Profile.route) { ProfileScreen() }
        }
    }
}

@Composable
fun HomeScreen() {
    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        Text("Home Screen", style = MaterialTheme.typography.headlineMedium)
    }
}

@Composable
fun SearchScreen() {
    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        Text("Search Screen", style = MaterialTheme.typography.headlineMedium)
    }
}

@Composable
fun ProfileScreen() {
    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        Text("Profile Screen", style = MaterialTheme.typography.headlineMedium)
    }
}`
    },
    badge: {
        icon: "🧭",
        name: "Navigator",
        description: "Mastered Navigation in Compose"
    }
};