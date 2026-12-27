import { Link } from 'react-router-dom';
import PageState from '../components/common/PageState';
import { useTasks } from '../hooks/useTasks';
import { categories } from '../utils/taskUtils';

function Categories() {
    const { tasks, loading, error, loadTasks } = useTasks();

    return (
        <PageState loading={loading} error={error} onRetry={loadTasks}>
            <div>
                <h1>Categories</h1>
                <div className="stats">
                    {categories.map((category) => {
                        const count = tasks.filter((t) => t.category === category).length;
                        const label = category.charAt(0).toUpperCase() + category.slice(1);
                        return (
                            <div key={category} className="card">
                                <h2>{label}</h2>
                                <p>{count} {count === 1 ? 'task' : 'tasks'}</p>
                                <Link to={'/tasks?category=' + category}>View tasks</Link>
                            </div>
                        );
                    })}
                </div>
            </div>
        </PageState>
    );
}

export default Categories;