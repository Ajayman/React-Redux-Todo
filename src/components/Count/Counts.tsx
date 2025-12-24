import { increment, decrement } from "../../features/count/countSlice"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../app/store"
export function Count() {
    const count = useSelector((state: RootState) => state.count.value)
    const dispatch = useDispatch();
    return (
        <>
            <button onClick={() => dispatch(increment())}>Increment</button>
            <p>{count}</p>
            <button onClick={() => dispatch(decrement())}>Drecement</button>
        </>
    )
}                                                                                                                                                               