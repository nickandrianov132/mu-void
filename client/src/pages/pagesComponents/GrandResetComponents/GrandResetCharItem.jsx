import { useFetchAccountCharGrandresetMutation } from "../../../services/userApi";
import { grCheck3rdProff, grCheckLevel, grCheckOnline, grCheckReset, grCheckValid, grCheckZen } from "../../../utils/functions";
import GrandResetCheck from "./GrandResetCheck";
import SpinnerSmall from '../../../components/SpinnerSmall'

const GrandResetCharItem = ({cName, cClass, cLevel, cReset, cGrandReset, cZen, cOnline}) => {
    const [fetchAccountCharGrandReset, { data, isLoading, isSuccess, isError, error }] = useFetchAccountCharGrandresetMutation()

    async function handlerGrandReset(e) {
        e.preventDefault()
        const character = {name: cName}
        await fetchAccountCharGrandReset(character)
    }
    const name = 'alex'
    const greeting = `Hello - ${name}`
    if(isSuccess) {
        console.log(data);

    }
    return (
        <div className='grand_reset_item_container'>
            <div className='grand_reset_item_head'>
                <div className='gr_char_title_group'>
                    <h5>{cName}</h5>
                    <span className='gr_count_badge'>GR: {cGrandReset || 0}</span>
                </div>
                <div className='grand_reset_item_btn_wrapper'>
                    {isLoading ? (
                        <SpinnerSmall />
                    ) : (
                        <button
                            className={grCheckValid(cLevel, cReset, cZen, cClass, cOnline) ? 'grand_reset_btn_active' : 'grand_reset_btn_disable'}
                            disabled={!grCheckValid(cLevel, cReset, cZen, cClass, cOnline)}
                            onClick={(e) => handlerGrandReset(e)}
                        >
                            Grand Reset
                        </button>
                    )}
                </div>
            </div>
            <div className='grand_reset_item_body'>
                <GrandResetCheck title="3rd Prof" check={grCheck3rdProff(cClass)} />
                <GrandResetCheck title="Level" check={grCheckLevel(cLevel)} />
                <GrandResetCheck title="Reset" check={grCheckReset(cReset)} />
                <GrandResetCheck title="Zen" check={grCheckZen(cZen)} />
                <GrandResetCheck title="Offline" check={grCheckOnline(cOnline)} />
            </div>
            <div className="grand_reset_item_footer">
                {!grCheck3rdProff(cClass) && (
                    <span className="grand_reset_tip">🔸 Complete the 3rd Class Change Quest!</span>
                )}
                {!grCheckLevel(cLevel) && (
                    <span className="grand_reset_tip">🔸 Character must reach Level 400!</span>
                )}
                {!grCheckReset(cReset) && (
                    <span className="grand_reset_tip">🔸 Character must have 20 Resets!</span>
                )}
                {!grCheckZen(cZen) && (
                    <span className="grand_reset_tip">🔸 Requires 1kkk (1,000,000,000) Zen in inventory!</span>
                )}
                {!grCheckOnline(cOnline) && (
                    <span className="grand_reset_tip">🔸 Character must be offline!</span>
                )}
                {isError && <span className="grand_reset_tip">Error: {error.data.error}</span>}
                {isSuccess && <span className="grand_reset_tip_success">🎉 Success: {data.message} 🎁</span>}
            </div>
        </div>
    );
}

export default GrandResetCharItem;
