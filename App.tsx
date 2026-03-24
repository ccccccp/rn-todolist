import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AddTaskScreen } from './src/components/AddTaskScreen';
import { EditTaskScreen } from './src/components/EditTaskScreen';
import { EmptyState } from './src/components/EmptyState';
import { FilterTabs } from './src/components/FilterTabs';
import { HeaderCard } from './src/components/HeaderCard';
import { TaskComposer } from './src/components/TaskComposer';
import { TaskSection } from './src/components/TaskSection';
import { colors, dateFilters, taskFilters } from './src/constants/theme';
import { useTodoList } from './src/hooks/useTodoList';

type RootStackParamList = {
  Home: undefined;
  AddTask: undefined;
  EditTask: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const todo = useTodoList();

  if (!todo.isHydrated) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color={colors.accent} />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: styles.stackContent,
            animation: 'slide_from_right',
            gestureEnabled: true,
            fullScreenGestureEnabled: true,
          }}
        >
          <Stack.Screen name="Home">
            {({ navigation }) => (
              <SafeAreaView style={styles.safeArea}>
                <View style={styles.screen}>
                  <TaskSection
                    tasks={todo.visibleTasks}
                    header={
                      <>
                        <HeaderCard
                          totalTasks={todo.totalTasks}
                          remainingTasks={todo.remainingTasks}
                          completedCount={todo.completedCount}
                          progress={todo.progress}
                        />
                        <TaskComposer
                          onPress={() => {
                            todo.resetComposerDraft();
                            navigation.navigate('AddTask');
                          }}
                        />
                        <FilterTabs
                          options={taskFilters}
                          activeValue={todo.activeFilter}
                          onChange={todo.setActiveFilter}
                        />
                        <View style={styles.filterBlock}>
                          <Text style={styles.filterLabel}>日期筛选</Text>
                          <FilterTabs
                            options={dateFilters}
                            activeValue={todo.activeDateFilter}
                            onChange={todo.setActiveDateFilter}
                            compact
                          />
                        </View>
                      </>
                    }
                    emptyState={<EmptyState />}
                    onToggleTask={todo.toggleTask}
                    onRemoveTask={todo.removeTask}
                    onEditTask={(taskId) => {
                      if (todo.openEditor(taskId)) {
                        navigation.navigate('EditTask');
                      }
                    }}
                  />
                </View>
              </SafeAreaView>
            )}
          </Stack.Screen>
          <Stack.Screen name="AddTask">
            {({ navigation }) => (
              <SafeAreaView style={styles.safeArea}>
                <View style={styles.screen}>
                  <AddTaskScreen
                    draft={todo.composerDraft}
                    onChangeDraft={todo.setComposerDraft}
                    onBack={() => navigation.goBack()}
                    onSubmit={() => {
                      if (todo.addTask()) {
                        navigation.goBack();
                      }
                    }}
                  />
                </View>
              </SafeAreaView>
            )}
          </Stack.Screen>
          <Stack.Screen name="EditTask">
            {({ navigation }) =>
              todo.editingTask ? (
                <SafeAreaView style={styles.safeArea}>
                  <View style={styles.screen}>
                    <EditTaskScreen
                      task={todo.editingTask}
                      draft={todo.editorDraft}
                      onChangeDraft={todo.setEditorDraft}
                      onBack={() => {
                        todo.closeEditor();
                        navigation.goBack();
                      }}
                      onSave={() => {
                        if (todo.saveEditingTask()) {
                          navigation.goBack();
                        }
                      }}
                    />
                  </View>
                </SafeAreaView>
              ) : (
                <SafeAreaView style={styles.safeArea}>
                  <View style={styles.loadingState}>
                    <ActivityIndicator size="large" color={colors.accent} />
                  </View>
                </SafeAreaView>
              )
            }
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4efe7',
  },
  stackContent: {
    backgroundColor: '#f4efe7',
  },
  screen: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    backgroundColor: '#f4efe7',
  },
  loadingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4efe7',
  },
  filterBlock: {
    marginBottom: 4,
  },
  filterLabel: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
});
