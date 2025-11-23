export default function ClubButton({clubId, clubName, onPickerClick}) {
    return (
        <div class="club-radio-button">
            <input type="radio" id={clubId} name="club" value={clubName} onClick={onPickerClick}/>
            <label for={clubId}>{clubName}</label>
        </div>
    );
}