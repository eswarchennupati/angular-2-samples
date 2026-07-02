declare var pendo: any;

export class Sorter{

    direction:number;
    key:string;

    constructor(){
        this.direction = 1;
    }

    sort(key:string,data:any[]){

        if(this.key === key){
            this.direction = -this.direction;
        }
        else{
            this.direction = 1;
        }

        this.key = key;

        data.sort((a,b) => {
            if(a[key] === b[key]){
                return 0;
            }
            else if(a[key] > b[key]){
                return this.direction;
            }
            else{
                return -this.direction;
            }
        });

        if (typeof pendo !== 'undefined') {
            pendo.track("grid_data_sorted", {
                sortColumn: key,
                sortDirection: this.direction === 1 ? "ascending" : "descending",
                rowCount: data.length
            });
        }
    }

}
